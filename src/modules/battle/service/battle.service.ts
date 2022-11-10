import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';
import { Battle } from './battle.entity';
import {
  IAutoBattleCreate,
  IBattleCreateFromList,
  IBattleEntityQuery,
  IBattleFindCommission,
  IBattleListEntityQuery,
  IBattleService,
} from './battle.service.interface';
import { BATTLE_CLIENT } from '../battle.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { In, JoinOptions, LessThanOrEqual, Not, Repository } from 'typeorm';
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

@Injectable()
export class BattleService extends BaseService<IBattle, Battle> implements IBattleService {
  constructor(
    @Inject(BATTLE_CLIENT) protected client: ClientProxy,
    @InjectRepository(Battle) protected repository: Repository<Battle>,
  ) {
    super();
  }

  async listBattles(data: IBattleListEntityQuery) {
    const query = {
      ..._.omit(data, 'account'),
      // open: true,
    };

    return super.find(query, {});
  }

  async getById(dto, account) {
    let { docs: battleGames } = await this.client
      .send(BattleGamePattern.FIND_WITH_PAGINATE, {
        battle: dto.id,
        include: ['account'],
      })
      .toPromise();

    const isIssetAccountGame = _.some(battleGames, (game: any) => game.account.id === account.id);
    if (!isIssetAccountGame) {
      throw new BadRequestException('not found battle');
    }

    const battle = await super.findOne(dto);

    return {
      ...battle,
      battleGames,
    };
  }

  async manyBattles(data: IBattleListEntityQuery, options: IPaginateOptions, account: IAccount) {
    const battlesPaginate = await super.find(
      {
        ...data,
        notCreator: account.id,
      },
      { ...options, include: ['creator', 'battleGames'] },
    );

    const battles = [];
    for (const battle of battlesPaginate.docs) {
      const battleGames = await this.client
        .send(BattleGamePattern.FIND_MANY, {
          battle: battle.id,
          relations: ['account'],
        })
        .toPromise();

      battles.push({
        ...battle,
        creator: _.pick(battle.creator, ['id', 'nickname']),
        battleGames: _.map(battleGames, (game) => {
          return {
            ...game,
            account: _.pick(game.account, ['id', 'nickname']),
          };
        }),
      });
    }

    return { ...battlesPaginate, docs: battles };
  }

  async myBattles(data: IBattleListEntityQuery, account: IAccount) {
    const accountBattleGames = await this.client
      .send(BattleGamePattern.FIND_MANY, {
        account: account.id,
        relations: ['battle'],
      })
      .toPromise();

    const battleIds: string[] = _.map(accountBattleGames, (battleGame: any) => battleGame.battle.id);
    const allBattleGames = await this.client
      .send(BattleGamePattern.FIND_MANY, {
        battles: battleIds,
        relations: ['battle', 'account'],
      })
      .toPromise();

    const allBattles = await this.repository.find({
      where: {
        id: In<string>(battleIds) as any,
      },
      join: {
        alias: 'battle',
        leftJoinAndSelect: { creator: 'battle.creator' },
      },
    });

    const battles = _.map(allBattles, (battle: any) => {
      const battleGames = _.filter(allBattleGames, (game) => game.battle.id === battle.id);

      return {
        ...battle,
        creator: _.pick(battle.creator, ['id', 'nickname']),
        battleGames: _.map(battleGames, (game) => {
          return {
            ..._.omit(game, 'battle'),
            account: _.pick(game.account, ['id', 'nickname']),
          };
        }),
      };
    });

    return battles;
  }

  async createAutoBattle(data: IAutoBattleCreate, account: IAccount): Promise<IBattle> {
    const convertedAmount = convertToDecimal(data.amount, data.currency);
    const accountBalance: bigint = BigInt(account[data.currency]);

    if (account.inGame) {
      throw new BadRequestException('the user already has an active game');
    }
    if (accountBalance < convertedAmount) {
      throw new BadRequestException('insufficient funds');
    }

    const query = {
      amount: parseInt(String(convertedAmount), 10),
      currency: data.currency,
      open: true,
    };

    let conditionGame: any;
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
        (game: any) =>
          account.rating > game.rating - 200 && account.rating < game.rating + 200 && game.account.id !== account.id,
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
        players: 0,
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

    const tickets = accountDb.tickets >= 5 ? 5 : accountDb.tickets + 1;

    await this.client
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
      })
      .toPromise();

    return battle;
  }

  async createBattleFromList(data: IBattleCreateFromList): Promise<IBattle> {
    if (data.account.inGame) {
      throw new BadRequestException('the user already has an active game');
    }

    const isAvailableList = data.account.tickets >= 5;

    if (!isAvailableList) {
      throw new BadRequestException('List battles is access denied');
    }

    const battle = await super.findOne({ id: data.id, open: true });

    const battleGame: any = await this.client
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

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: data.account.id },
        update: {
          $inc: {
            games: 1,
            listGame: 1,
          },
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
      })
      .toPromise();

    return battle;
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

      return _.reduce(battles, (memo, value) => (memo += value.amount * value.party * 0.1), 0);
    }

    return 0;
  }

  protected async makeQuery(findData: IBattleEntityQuery) {
    const query: FindConditions<Battle> = _.omit(findData, ['ids', 'lessAmount', 'notCreator']);

    if (findData.ids) {
      query.id = In<string>(findData.ids) as any;
    }

    if (findData.lessAmount) {
      query.amount = LessThanOrEqual<number>(findData.lessAmount / 1e18) as any;
    }

    if (findData.notCreator) {
      query.creator = Not<string>(findData.notCreator) as any;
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
