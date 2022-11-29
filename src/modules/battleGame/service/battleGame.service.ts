import * as _ from 'lodash';
import moment from 'moment';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { BattleGame } from './battleGame.entity';
import { BATTLE_GAME_CLIENT } from '../battleGame.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { In, JoinOptions, LessThan, Repository } from 'typeorm';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';
import {
  IBattleGameByBattleQuery,
  IBattleGameCreate,
  IBattleGameEntityQuery,
  IBattleGameFinish,
  IBattleGameScore,
  IBattleGameService,
  IBattleGameStart,
  IBattleGameUpdate,
} from './battleGame.service.interface';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';
import { AccountPattern } from '../../../lib/enums/models/account.enums';
import { BattlePattern } from '../../../lib/enums/models/battle.enums';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { IBaseServiceOptions } from '../../../lib/services/base/base.service.interface';
import { TransactionPattern } from '../../../lib/enums/models/transaction.enums';
import { TransactionType } from '../../../lib/enums/transaction.enums';
import { Cron, CronExpression } from '@nestjs/schedule';
import { FindManyOptions } from 'typeorm/find-options/FindManyOptions';
import { FindConditions } from 'typeorm/find-options/FindConditions';
import { ConfigService } from '@nestjs/config';
import { ScoreStatsPattern } from '../../../lib/enums/models/score-stats.enums';

@Injectable()
export class BattleGameService extends BaseService<IBattleGame, BattleGame> implements IBattleGameService {
  constructor(
    @Inject(BATTLE_GAME_CLIENT) protected client: ClientProxy,
    @InjectRepository(BattleGame) protected repository: Repository<BattleGame>,
    private readonly configService: ConfigService,
  ) {
    super();
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async notStartedGames() {
    let stopped = false;

    let limit = 10;
    let page = 1;

    while (!stopped) {
      const fullOptions: FindManyOptions<BattleGame> = {
        where: {
          start: false,
          finish: false,
          createDate: LessThan(moment().subtract(15, 'minutes').toDate()),
        },
        skip: limit * (page - 1),
        take: limit,
        join: {
          alias: 'battleGame',
          leftJoinAndSelect: { account: 'battleGame.account', battle: 'battleGame.battle' },
        },
      };

      const games: IBattleGame[] = await this.repository.find(fullOptions);

      for (const game of games) {
        await this.makeLeave(game);
      }

      page += 1;
      if (!games.length) {
        stopped = !games.length;
        page = 1;
      }
    }
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async notFinishGames() {
    let stopped = false;

    let limit = 10;
    let page = 1;

    while (!stopped) {
      const fullOptions: FindManyOptions<BattleGame> = {
        where: {
          start: true,
          finish: false,
          start_time: LessThan(moment().subtract(15, 'minutes').toDate()),
        },
        skip: limit * (page - 1),
        take: limit,
        join: {
          alias: 'battleGame',
          leftJoinAndSelect: { account: 'battleGame.account', battle: 'battleGame.battle' },
        },
      };

      const games: IBattleGame[] = await this.repository.find(fullOptions);
      for (const game of games) {
        await this.makeLeave(game);
      }

      page += 1;
      if (!games.length) {
        stopped = !games.length;
        page = 1;
      }
    }
  }

  async findByBattle(findData: IBattleGameByBattleQuery) {
    await super.findOneOrException(findData);
    return super.find({ battle: findData.battle }, { limit: 10 });
  }

  async updateOne(findData: IBattleGameEntityQuery, data: IBattleGameUpdate): Promise<IBattleGame> {
    return super.updateOne(findData, data);
  }

  async create(data: IBattleGameCreate): Promise<IBattleGame> {
    return super.create(data);
  }

  async findMany(findData: IBattleGameEntityQuery): Promise<IBattleGame[]> {
    const query = await this.makeQuery(findData);
    return this.repository.find(query);
  }

  async start(data: IBattleGameStart): Promise<IBattleGame> {
    const game = await this.repository.findOne({
      id: data.id,
      account: data.account,
    });

    if (game.start) {
      throw new BadRequestException('Game has been already started');
    }

    if (game.finish) {
      throw new BadRequestException('Game has been already finished');
    }

    return await super.updateOne(
      {
        id: data.id,
        account: data.account,
      },
      {
        start: true,
        finish: false,
        start_time: new Date(),
      },
    );
  }

  async score(data: IBattleGameScore): Promise<IBattleGame> {
    const battleGame: IBattleGame = await this.repository.findOne(
      {
        id: data.id,
        account: data.account,
      },
      {
        relations: ['battle'],
        select: ['id', 'start', 'finish', 'battle', 'score'],
      },
    );

    if (!battleGame.start) {
      throw new BadRequestException('Game not started yet');
    }

    if (battleGame.finish) {
      throw new BadRequestException('Game has been already finished');
    }

    await this.client
      .send(ScoreStatsPattern.CREATE, {
        battle: battleGame.battle.id,
        battleGame: battleGame.id,
        account: data.account,
        score: battleGame.score,
      })
      .toPromise();

    return await super.updateOne(
      {
        id: data.id,
      },
      {
        score: battleGame.score + 1,
      },
    );
  }

  async finish(data: IBattleGameFinish, account: IAccount): Promise<IBattleGame> {
    let battleGame: IBattleGame = await super.findOne(
      {
        id: data.id,
        account: account.id,
      },
      {
        include: ['battle', 'account'],
      },
    );

    if (!battleGame.start) {
      throw new BadRequestException('Game not started yet');
    }

    if (battleGame.finish) {
      throw new BadRequestException('Game has been already finished');
    }

    const battle: IBattle = await this.client
      .send(BattlePattern.FIND_ONE, {
        query: { id: battleGame.battle.id },
      })
      .toPromise();

    const decryptedScore = parseInt('0x' + data.score) / 11451;
    const received_score = decryptedScore;

    const endTime = moment();
    const startTime = moment(battleGame.start_time);
    const duration = moment(endTime).diff(startTime, 'seconds');

    let rejection = 0;

    if (received_score !== 0) {
      if ((received_score - battleGame.score) / received_score > 0.1) {
        rejection = 1;
      }
      if (duration > 600) {
        rejection = 2;
      }
    }

    await super.updateOne(
      {
        id: battleGame.id,
      },
      {
        received_score,
        finish: true,
        duration,
        rejection,
      },
    );

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: account.id },
        update: { inGame: false },
      })
      .toPromise();

    const updatedBattle: IBattle = await this.client
      .send(BattlePattern.UPDATE_ONE, {
        query: { id: battle.id },
        update: { open: battle.players === 0, players: battle.players + 1 },
      })
      .toPromise();

    if (updatedBattle.players === 1 && rejection !== 0) {
      await this.client
        .send(AccountPattern.UPDATE_ONE, {
          query: { id: account.id },
          update: {
            loses: account.loses + 1,
            rating: account.rating - 25,
          },
        })
        .toPromise();
    }

    if (updatedBattle.players === 2) {
      const result: IBattleGame[] = await this.repository.find({
        where: {
          battle: updatedBattle.id,
        },
        join: {
          alias: 'battleGame',
          leftJoinAndSelect: { account: 'battleGame.account', battle: 'battleGame.battle' },
        },
      });

      if (result.length === 2) {
        let winner: IAccount;
        let winBattleGameId;
        let looser: IAccount;

        if (result[0].score > result[1].score) {
          winBattleGameId = result[0].id;
          winner = result[0].account;
          looser = result[1].account;
        }

        if (result[0].score < result[1].score) {
          winBattleGameId = result[1].id;
          winner = result[1].account;
          looser = result[0].account;
        }

        if (rejection !== 0) {
          const winGame = _.find(result, (game) => game.account.id !== account.id);
          winBattleGameId = winGame.id;
          winner = winGame.account;
          looser = account;
        }

        if (winner) {
          await this.client
            .send(AccountPattern.UPDATE_ONE, {
              query: { id: winner.id },
              update: {
                wins: winner.wins + 1,
                rating: winner.rating + 25,
              },
            })
            .toPromise();

          await super.updateOne(
            {
              id: winBattleGameId,
            },
            {
              winner: true,
            },
            {
              include: ['battle', 'account'],
            },
          );

          await this.client
            .send(BattlePattern.UPDATE_ONE, {
              query: { id: battle.id },
              update: { winner: winner.id },
            })
            .toPromise();

          const commissionPercent = this.configService.get('game.commissionOnWinnings');

          const totalAmount = BigInt(battle.amount) * BigInt(battle.party);
          const accountBalance = BigInt(winner[battle.currency]);
          const commission = (totalAmount / BigInt(100)) * BigInt(commissionPercent);
          const amount = totalAmount - commission;
          const newBalance = accountBalance + amount;
          const newEarnedBalance = BigInt(winner[`e${battle.currency}`]) + BigInt(amount);

          await this.client
            .send(AccountPattern.UPDATE_ONE, {
              query: { id: winner.id },
              update: {
                [battle.currency]: Number(newBalance),
                [`e${battle.currency}`]: Number(newEarnedBalance),
              },
            })
            .toPromise();

          await this.client
            .send(TransactionPattern.CREATE, {
              account: winner.id,
              amount: Number(amount),
              currency: battle.currency,
              commission: Number(commission),
              type: TransactionType.REWARD,
            })
            .toPromise();
        }
        if (looser) {
          await this.client
            .send(AccountPattern.UPDATE_ONE, {
              query: { id: looser.id },
              update: {
                loses: looser.loses + 1,
                rating: looser.rating - 25,
              },
            })
            .toPromise();
        }

        if (!winner && !looser) {
          for (const game of result) {
            const currency = game.battle.currency;
            const amount = game.battle.amount;
            const newBalance = game.account[currency] + amount;

            await this.client
              .send(AccountPattern.UPDATE_ONE, {
                query: { id: game.account.id },
                update: {
                  [currency]: Number(newBalance),
                },
              })
              .toPromise();

            await this.client
              .send(TransactionPattern.CREATE, {
                account: game.account.id,
                amount: Number(amount),
                currency: currency,
                commission: 0,
                type: TransactionType.REFUND,
              })
              .toPromise();
          }
        }
      }
    }

    return super.findOne(
      {
        id: data.id,
      },
      {
        include: ['battle', 'account'],
      },
    );
  }

  protected async makeLeave(game) {
    await super.updateOne(
      {
        id: game.id,
      },
      {
        finish: true,
        leave: true,
      },
    );

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: game.account.id },
        update: {
          inGame: false,
          loses: game.account.loses + 1,
          rating: game.account.rating - 25,
        },
      })
      .toPromise();

    if (game.battle.players) {
      const battleGames: IBattleGame[] = await this.repository.find({
        where: {
          battle: game.battle.id,
        },
        join: {
          alias: 'battleGame',
          leftJoinAndSelect: { account: 'battleGame.account', battle: 'battleGame.battle' },
        },
      });

      const winGame = _.find(battleGames, { finish: true, leave: false });
      if (winGame) {
        const winner = winGame.account;

        await this.client
          .send(AccountPattern.UPDATE_ONE, {
            query: { id: winner.id },
            update: {
              wins: winner.wins + 1,
              rating: winner.rating + 25,
            },
          })
          .toPromise();

        await super.updateOne(
          {
            id: winGame.id,
          },
          {
            winner: true,
          },
        );

        const battle = await this.client
          .send(BattlePattern.UPDATE_ONE, {
            query: { id: winGame.battle.id },
            update: { winner: winner.id },
          })
          .toPromise();

        const totalAmount = BigInt(battle.amount) * BigInt(battle.party);
        const accountBalance = BigInt(winner[battle.currency]);
        const newBalance = accountBalance + (totalAmount / BigInt(100)) * BigInt(90);
        const commission = totalAmount - (totalAmount / BigInt(100)) * BigInt(90);
        const amount = totalAmount - commission;

        await this.client
          .send(AccountPattern.UPDATE_ONE, {
            query: { id: winner.id },
            update: {
              [battle.currency]: Number(newBalance),
              ['e' + battle.currency]: Number(amount),
            },
          })
          .toPromise();

        await this.client
          .send(TransactionPattern.CREATE, {
            account: winner.id,
            amount: Number(amount),
            currency: battle.currency,
            commission: Number(commission),
            type: TransactionType.REWARD,
          })
          .toPromise();
      }
    }
  }

  protected async makeQuery(findData: IBattleGameEntityQuery) {
    const query: FindConditions<BattleGame> = _.omit(findData, ['ids', 'battles']);

    if (findData.ids) {
      query.id = In<string>(findData.ids) as any;
    }

    if (findData.battles) {
      query.battle = In<string>(findData.battles) as any;
    }

    return query;
  }

  protected makeJoin(options?: IBaseServiceOptions) {
    if (!options?.include) {
      return;
    }

    const join: JoinOptions = { alias: 'battleGame' };
    if (_.some(options.include, (value) => value === 'account')) {
      join.leftJoinAndSelect = { ...(join.leftJoinAndSelect || {}), account: 'battleGame.account' };
    }

    if (_.some(options.include, (value) => value === 'battle')) {
      join.leftJoinAndSelect = { ...(join.leftJoinAndSelect || {}), battle: 'battleGame.battle' };
    }

    return join;
  }
}
