import * as _ from 'lodash';
import { Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { BattleGame } from './battleGame.entity';
import { BATTLE_GAME_CLIENT } from '../battleGame.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { JoinOptions, Repository } from 'typeorm';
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

@Injectable()
export class BattleGameService extends BaseService<IBattleGame, BattleGame> implements IBattleGameService {
  constructor(
    @Inject(BATTLE_GAME_CLIENT) protected client: ClientProxy,
    @InjectRepository(BattleGame) protected repository: Repository<BattleGame>,
  ) {
    super();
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

  async start(data: IBattleGameStart): Promise<IBattleGame> {
    return await super.updateOne(
      {
        id: data.id,
        account: data.account,
        start: false,
        finish: false,
      },
      {
        start: true,
        finish: false,
      },
    );
  }

  async score(data: IBattleGameScore): Promise<IBattleGame> {
    const battleGame: IBattleGame = await super.findOneOrException({
      id: data.id,
      account: data.account,
      start: true,
      finish: false,
    });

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
    let battleGame: any = await super.findOneOrException(
      {
        id: data.id,
        account: account.id,
        start: true,
        finish: false,
      },
      {
        include: ['battle', 'account'],
      },
    );

    const battle: IBattle = await this.client
      .send(BattlePattern.FIND_ONE, {
        query: { id: battleGame.battle.id },
      })
      .toPromise();

    const decryptedScore = parseInt('0x' + data.score) / 11451;
    const received_score = decryptedScore;

    // console.log('received_score', received_score);

    if (received_score !== 0) {
      if ((received_score - battleGame.score) / received_score > 0.1) {
        // блок
      }
    }

    battleGame = await super.updateOne(
      {
        id: battleGame.id,
      },
      {
        received_score,
        finish: true,
        duration: data.duration,
      },
      {
        include: ['battle', 'account'],
      },
    );

    let accountDb = await this.client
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

    if (updatedBattle.players === 2) {
      const result: any = await super.find(
        { battle: updatedBattle.id },
        {
          limit: 10,
          sort: '-score',
          include: ['account', 'battle'],
        },
      );

      if (result.total === 2) {
        let winner: IAccount;
        let winBattleGameId;

        if (result.docs[0].score > result.docs[1].score) {
          winBattleGameId = result.docs[0].id;

          winner = await this.client
            .send(AccountPattern.UPDATE_ONE, {
              query: { id: result.docs[0].account.id },
              update: {
                wins: accountDb.wins + 1,
                rating: accountDb.rating + 25,
              },
            })
            .toPromise();

          await this.client
            .send(AccountPattern.UPDATE_ONE, {
              query: { id: result.docs[1].account.id },
              update: {
                loses: accountDb.loses + 1,
                rating: accountDb.rating - 25,
              },
            })
            .toPromise();
        } else if (result.docs[0].score < result.docs[1].score) {
          winBattleGameId = result.docs[1].id;

          winner = await this.client
            .send(AccountPattern.UPDATE_ONE, {
              query: { id: result.docs[1].account.id },
              update: {
                wins: accountDb.wins + 1,
                rating: accountDb.rating + 25,
              },
            })
            .toPromise();

          await this.client
            .send(AccountPattern.UPDATE_ONE, {
              query: { id: result.docs[0].account.id },
              update: {
                loses: accountDb.loses + 1,
                rating: accountDb.rating - 25,
              },
            })
            .toPromise();
        }

        if (winner) {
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
              query: { id: battleGame.battle.id },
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
              query: { id: account.id },
              update: {
                [battle.currency]: Number(newBalance),
                ['e' + battle.currency]: Number(amount),
              },
            })
            .toPromise();

          await this.client
            .send(TransactionPattern.CREATE, {
              account: account.id,
              amount: Number(amount),
              currency: battle.currency,
              commission: Number(commission),
              type: TransactionType.REWARD,
            })
            .toPromise();
        } else {
          for (const game of result.docs) {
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
