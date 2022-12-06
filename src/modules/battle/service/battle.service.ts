import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import {
  IBattle,
  IBattleInfoSite,
  IBattleOwnerSite,
  IBattleSite,
} from '../../../lib/interfaces/models/battle.interface';
import { Battle } from './battle.entity';
import {
  IAutoBattleCreate,
  IBattleCreateFromList,
  IBattleEntityQuery,
  IBattleFindCommission,
  IBattleListEntityQuery,
  IBattleService,
  IBattleSqlQuery,
} from './battle.service.interface';
import { BATTLE_CLIENT } from '../battle.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { In, JoinOptions, LessThan, Repository } from 'typeorm';
import * as _ from 'lodash';
import { BattleGamePattern } from '../../../lib/enums/models/battleGame.enums';
import { AccountPattern } from '../../../lib/enums/models/account.enums';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { IPaginateOptions, IPaginateResult } from '../../../lib/interfaces/paginate.interface';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';
import { TransactionType } from '../../../lib/enums/transaction.enums';
import { convertToDecimal } from '../../../lib/utils/helpers/crypto.helper';
import { TransactionPattern } from '../../../lib/enums/models/transaction.enums';
import { FindConditions } from 'typeorm/find-options/FindConditions';
import { IBaseServiceOptions } from '../../../lib/services/base/base.service.interface';
import { ConfigService } from '@nestjs/config';
import { FindManyOptions } from 'typeorm/find-options/FindManyOptions';
import moment from 'moment';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class BattleService extends BaseService<IBattle, Battle> implements IBattleService {
  constructor(
    @Inject(BATTLE_CLIENT) protected client: ClientProxy,
    @InjectRepository(Battle) protected repository: Repository<Battle>,
    private readonly configService: ConfigService,
  ) {
    super();
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async closeBattles() {
    const timeoutWaitingAutoBattle = this.configService.get('game.timeoutWaitingAutoBattle');

    let limit = 10;
    let page = 1;

    while (true) {
      const fullOptions: FindManyOptions<Battle> = {
        where: {
          open: true,
          createDate: LessThan(moment().subtract(timeoutWaitingAutoBattle, 'minutes').toDate()),
        },
        relations: ['creator'],
        select: ['id', 'currency', 'amount', 'creator'],
        skip: limit * (page - 1),
        take: limit,
      };

      const battles: IBattle[] = await this.repository.find(fullOptions);

      if (!battles.length) {
        break;
      }

      for (const battle of battles) {
        await this.repository.update(battle.id, {
          open: false,
        });

        const accountDb: IAccount = await this.client
          .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { id: battle.creator.id } })
          .toPromise();

        const currency = battle.currency;
        const amount = BigInt(battle.amount);
        const accountBalance = BigInt(accountDb[currency]);
        const newBalance = accountBalance + amount;

        const { bnb, snk, busd } = await this.client
          .send(AccountPattern.UPDATE_ONE, {
            query: { id: battle.creator.id },
            update: {
              [currency]: Number(newBalance),
            },
          })
          .toPromise();

        await this.client
          .send(TransactionPattern.CREATE, {
            account: battle.creator.id,
            amount: Number(amount),
            currency: currency,
            commission: 0,
            type: TransactionType.REFUND,
            bnb,
            snk,
            busd,
          })
          .toPromise();
      }

      page++;
    }
  }

  async getById(dto, account) {
    const sqlWhereText = this.makeSqlWhereText({ id: dto.id });

    const battle = await this.repository
      .createQueryBuilder('battle')
      .innerJoin('battle.battleGames', 'battleGame')
      .where(sqlWhereText, { id: dto.id })
      .innerJoinAndSelect('battle.battleGames', 'battleGames')
      .innerJoinAndSelect('battle.creator', 'creator')
      .innerJoinAndSelect('battleGames.account', 'account')
      .leftJoinAndSelect('battle.winner', 'winner')
      .select([
        'battle.id',
        'battle.amount',
        'battle.currency',
        'battle.open',
        'battle.createDate',
        'battleGames',
        'account.id',
        'account.nickname',
        'creator.id',
        'creator.nickname',
        'winner.id',
        'winner.nickname',
      ])
      .getOne();

    if (!battle) {
      throw new NotFoundException('Battle is not found.');
    }

    const accountInBattleGame = _.some(battle.battleGames, (battleGame) => battleGame.account.id === account.id);

    if (!accountInBattleGame) {
      throw new ForbiddenException('Battle is forbidden');
    }

    return battle as IBattleInfoSite;
  }

  async ownerBattles(
    data: IBattleListEntityQuery,
    options: IPaginateOptions,
    account: IAccount,
  ): Promise<IPaginateResult<IBattleOwnerSite>> {
    data = _.assign({ account: account.id }, data);

    const sqlWhereText = this.makeSqlWhereText(data);

    const page = options.page ?? 1;
    const limit = options.limit ?? 10;
    const offset = limit * (page - 1);

    const docs = await this.repository
      .createQueryBuilder('battle')
      .innerJoin('battle.battleGames', 'battleGame')
      .where(sqlWhereText, { ...data, account: account.id })
      .innerJoinAndSelect('battle.battleGames', 'battleGames')
      .innerJoinAndSelect('battleGames.account', 'account')
      .select([
        'battle.id',
        'battle.amount',
        'battle.currency',
        'battle.open',
        'battle.players',
        'battle.createDate',
        'battleGames.account',
        'battleGames.id',
        'battleGames.score',
        'battleGames.start',
        'battleGames.finish',
        'battleGames.winner',
        'battleGames.leave',
        'battleGames.rating',
        'account.id',
        'account.nickname',
      ])
      .orderBy('battle.createDate', 'DESC')
      .skip(offset)
      .take(limit)
      .getMany();

    const total = await this.repository
      .createQueryBuilder('battle')
      .innerJoin('battle.battleGames', 'battleGame')
      .where(sqlWhereText, { ...data, account: account.id })
      .getCount();

    const pages = _.round(total / limit) || 1;

    return {
      docs: docs as IBattleOwnerSite[],
      total,
      limit,
      page,
      pages,
    };
  }

  async listBattles(data: IBattleListEntityQuery, options: IPaginateOptions, account: IAccount) {
    const currencyBets = this.configService.get(`game.hashBet`);
    const currencyBetEnum = _.chain(currencyBets).values().flatten().value();

    const amountIsInCorrect = data.amount && !currencyBetEnum.includes(data.amount);
    const everyAmountIsInCorrect = data.amounts && !_.every(data.amounts, (value) => currencyBetEnum.includes(value));

    if (amountIsInCorrect || everyAmountIsInCorrect) {
      throw new BadRequestException('The amount is incorrect');
    }

    data = _.assign({ open: true, notCreator: account.id }, data);

    const sqlWhereText = this.makeSqlWhereText(data);

    const page = options.page ?? 1;
    const limit = options.limit ?? 10;
    const offset = limit * (page - 1);

    const docsDb = await this.repository
      .createQueryBuilder('battle')
      .innerJoin('battle.battleGames', 'battleGame')
      .where(sqlWhereText, data)
      .innerJoinAndSelect('battle.creator', 'creator')
      .select([
        'battle.id',
        'battle.amount',
        'battle.currency',
        'battle.open',
        'creator.id',
        'creator.nickname',
        'battle.createDate',
        'battleGame.rating',
      ])
      .orderBy('battle.createDate', 'DESC')
      .skip(offset)
      .take(limit)
      .getMany();

    const docs = _.map(docsDb, (battle) => {
      const rating = _.get(_.first(battle.battleGames), 'rating');
      return _.defaults(_.omit(battle, 'battleGames'), { rating });
    });

    const total = await this.repository
      .createQueryBuilder('battle')
      .innerJoin('battle.battleGames', 'battleGame')
      .where(sqlWhereText, data)
      .getCount();

    const pages = _.ceil(total / limit) ?? 1;

    return {
      docs: docs as IBattleSite[],
      total,
      limit,
      page,
      pages,
    };
  }

  async createAutoBattle(data: IAutoBattleCreate, account: IAccount): Promise<IBattleInfoSite> {
    const currencyBetEnum = this.configService.get(`game.hashBet.${data.currency}`);

    if (!currencyBetEnum.includes(data.amount)) {
      throw new BadRequestException('The bet is incorrect');
    }

    const convertedAmount = convertToDecimal(data.amount, data.currency);
    const accountBalance: bigint = BigInt(account[data.currency]);

    if (account.inGame) {
      throw new BadRequestException('The user already has an active game');
    }
    if (accountBalance < convertedAmount) {
      throw new BadRequestException('Insufficient funds');
    }

    const query = {
      amount: parseInt(String(convertedAmount), 10),
      currency: data.currency,
      open: true,
    };

    let conditionGame: IBattleGame;
    const battleGames: IBattleGame[] = [];
    const battles: IPaginateResult<IBattle> = await super.find(query, { limit: 100 });

    if (battles.total) {
      for (const battle of battles.docs) {
        const battleGame: IBattleGame = await this.client
          .send(BattleGamePattern.FIND_ONE, {
            query: {
              battle: battle.id,
            },
            options: {
              include: ['account', 'battle'],
            },
          })
          .toPromise();

        battleGames.push(battleGame);
      }

      conditionGame = _.find(
        battleGames,
        (game) =>
          account.rating >= game.rating - 200 && account.rating <= game.rating + 200 && game.account.id !== account.id,
      );
    }

    let battle;
    if (conditionGame) {
      battle = await super.updateOne({ id: conditionGame.battle.id, open: true }, { open: false });
    } else {
      const createData = {
        creator: account.id,
        amount: convertedAmount,
        currency: data.currency,
        open: false,
        party: 2,
      };

      battle = await super.create(createData);
    }

    await this.client
      .send(BattleGamePattern.CREATE, {
        battle: battle.id,
        account: account.id,
        score: 0,
        winner: false,
        finish: false,
        start: false,
        leave: false,
        received_score: 0,
        duration: 0,
        rating: account.rating,
      })
      .toPromise();

    const accountDb: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { id: account.id } })
      .toPromise();

    const ticketsToList = this.configService.get('game.ticketsToList');
    const tickets = accountDb.tickets >= ticketsToList ? ticketsToList : accountDb.tickets + 1;

    const { bnb, snk, busd } = await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: account.id },
        update: {
          [data.currency]: Number(accountBalance - convertedAmount),
          games: accountDb.games + 1,
          firstGame: accountDb.firstGame + 1,
          inGame: true,
          tickets,
        },
      })
      .toPromise();

    await this.client
      .send(TransactionPattern.CREATE, {
        account: account.id,
        amount: Number(convertedAmount),
        currency: data.currency,
        commission: 0,
        type: TransactionType.BET,
        bnb,
        snk,
        busd,
      })
      .toPromise();

    return this.getById({ id: battle.id }, account);
  }

  async createBattleFromList(data: IBattleCreateFromList): Promise<IBattleInfoSite> {
    if (data.account.inGame) {
      throw new BadRequestException('The user already has an active game');
    }

    const ticketsToList = this.configService.get('game.ticketsToList');
    const isAvailableList = data.account.tickets >= ticketsToList;

    if (!isAvailableList) {
      throw new BadRequestException('List battles is access denied');
    }

    const battle = await super.findOneOrException({ id: data.id, open: true });

    const convertedAmount: bigint = BigInt(battle.amount);
    const accountBalance: bigint = BigInt(data.account[battle.currency]);

    if (accountBalance < convertedAmount) {
      throw new BadRequestException('Insufficient funds');
    }

    const battleGame: IBattleGame = await this.client
      .send(BattleGamePattern.FIND_ONE, {
        query: { battle: battle.id },
        options: {
          include: ['account', 'battle'],
        },
      })
      .toPromise();

    if (battleGame && battleGame.account.id === data.account.id) {
      throw new BadRequestException('Game by this battle already exists');
    }

    await super.updateOne({ id: data.id, open: true }, { open: false });

    await this.client
      .send(BattleGamePattern.CREATE, {
        battle: battle.id,
        account: data.account.id,
        score: 0,
        winner: false,
        finish: false,
        start: false,
        leave: false,
        received_score: 0,
        duration: 0,
        rating: data.account.rating,
      })
      .toPromise();

    const accountDb: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { id: data.account.id } })
      .toPromise();

    const { bnb, snk, busd } = await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: data.account.id },
        update: {
          $inc: {
            games: 1,
            listGame: 1,
          },
          [battle.currency]: Number(accountBalance - convertedAmount),
          games: accountDb.games + 1,
          listGame: accountDb.listGame + 1,
          inGame: true,
          tickets: 0,
        },
      })
      .toPromise();

    await this.client
      .send(TransactionPattern.CREATE, {
        account: data.account.id,
        amount: battle.amount,
        currency: battle.currency,
        commission: 0,
        type: TransactionType.BET,
        bnb,
        snk,
        busd,
      })
      .toPromise();

    return this.getById({ id: battle.id }, data.account);
  }

  async findCommission(data: IBattleFindCommission): Promise<number> {
    const condition = {
      commission: null,
      winner: data.account,
      currency: data.currency,
    };

    const battles: IBattle[] = await this.repository.find(condition);
    if (battles.length) {
      for (const battle of battles) {
        await super.updateOne({ id: battle.id }, { commission: true });
      }

      const commissionPercent = this.configService.get('game.commissionOnWinnings');
      const coefficient = commissionPercent / 100;

      return _.reduce(battles, (memo, value) => (memo += value.amount * value.party * coefficient), 0);
    }

    return 0;
  }

  protected makeSqlWhereText(data: IBattleSqlQuery): string {
    const sqlArray: string[] = [];

    if (data.account) {
      sqlArray.push('battleGame.accountId = :account');
    }

    if (data.notCreator) {
      sqlArray.push('battle.creator != :notCreator');
    }

    if (data.id) {
      sqlArray.push('battle.id = :id');
    }

    if (!_.isUndefined(data.open)) {
      sqlArray.push('battle.open = :open');
    }

    if (!_.isUndefined(data.leave)) {
      sqlArray.push('battleGame.leave = :leave');
    }

    if (data.amounts) {
      sqlArray.push(`battle.amount IN (${data.amounts.join(',')})`);
    } else if (data.amount) {
      sqlArray.push('battle.amount = :amount');
    }

    if (data.currencies) {
      sqlArray.push(`battle.currency IN (${"'" + data.currencies.join("','") + "'"})`);
    } else if (data.currency) {
      sqlArray.push('battle.currency = :currency');
    }

    return sqlArray.join(' AND ');
  }

  protected async makeQuery(findData: IBattleEntityQuery) {
    const query: FindConditions<Battle> = _.omit(findData, ['ids', 'notCreator']);

    if (findData.ids) {
      query.id = In<string>(findData.ids) as any;
    }

    return query;
  }

  protected makeJoin(options?: IBaseServiceOptions) {
    if (!options?.include) {
      return;
    }

    const join: JoinOptions = { alias: 'battle' };
    if (_.some(options.include, (value) => value === 'creator')) {
      join.leftJoinAndSelect = { ...(join.leftJoinAndSelect || {}), creator: 'battle.creator' };
    }

    return join;
  }
}
