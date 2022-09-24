import { Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { BattleGame } from './battleGame.entity';
import { BATTLE_GAME_CLIENT } from '../battleGame.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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
      },
      {
        start: true,
      },
    );
  }

  async score(data: IBattleGameScore): Promise<IBattleGame> {
    const battleGame: IBattleGame = await super.findOneOrException({
      id: data.id,
      account: data.account,
      start: true,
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

  async finish(data: IBattleGameFinish): Promise<IBattleGame> {
    const battleGame: IBattleGame = await super.findOneOrException({
      id: data.id,
      account: data.account,
      start: true,
      finish: false,
    });

    // сделать rpc
    const battle: IBattle = await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: data.account },
        update: { inGame: true },
      })
      .toPromise();

    const decryptedScore = parseInt('0x' + data.score) / 11451;
    const received_score = decryptedScore;

    if (received_score !== 0) {
      if ((received_score - battleGame.score) / received_score > 0.1) {
        // блок
      }
    }

    if (battle.players === 0) {
      // const updateDataBattle = { open: true, players: 1 };
      // const updateDataGame = { finish: true, duration: data.duration };
    } else {
    }

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: data.account },
        update: { inGame: false },
      })
      .toPromise();
  }
}
