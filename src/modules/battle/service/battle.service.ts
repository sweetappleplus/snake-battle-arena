import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';
import { Battle } from './battle.entity';
import {
  IAutoBattleCreate,
  IBattleCreateFromList,
  IBattleListEntityQuery,
  IBattleService,
} from './battle.service.interface';
import { BATTLE_CLIENT } from '../battle.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IPaginateOptions } from '../../../lib/interfaces/paginate.interface';
import * as _ from 'lodash';
import { BattleGamePattern } from '../../../lib/enums/models/battleGame.enums';
import { AccountPattern } from '../../../lib/enums/models/account.enums';
import { IAccount } from '../../../lib/interfaces/models/account.interface';

@Injectable()
export class BattleService extends BaseService<IBattle, Battle> implements IBattleService {
  constructor(
    @Inject(BATTLE_CLIENT) protected client: ClientProxy,
    @InjectRepository(Battle) protected repository: Repository<Battle>,
  ) {
    super();
  }

  async listBattles(data: IBattleListEntityQuery, options: IPaginateOptions) {
    const isAvailableList = data.account.tickets >= 5;

    if (!isAvailableList) {
      throw new BadRequestException('List battles is access denied');
    }

    const query = {
      ..._.omit(data, 'account'),
      open: true,
    };

    return super.find(query, options);
  }

  async createAutoBattle(data: IAutoBattleCreate): Promise<IBattle> {
    if (data.account.inGame) {
      throw new BadRequestException('the user already has an active game');
    }
    // create transactions

    const query = {
      amount: data.amount,
      currency: data.currency,
      open: true,
    };

    const existsBattle = await super.findOne(query);
    let battle;
    if (existsBattle) {
      battle = await super.updateOne({ id: existsBattle.id, open: true }, { open: false, players: 2 });
    } else {
      const createData = {
        creator: data.account.id,
        amount: data.amount,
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

    const account: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { id: data.account.id } })
      .toPromise();

    const tickets = account.tickets >= 5 ? 5 : account.tickets + 1;

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: data.account.id },
        update: { inGame: true, tickets },
      })
      .toPromise();

    return battle;
  }

  async createBattleFromList(data: IBattleCreateFromList): Promise<IBattle> {
    if (data.account.inGame) {
      throw new BadRequestException('the user already has an active game');
    }
    // create transactions

    const isAvailableList = data.account.tickets >= 5;

    if (!isAvailableList) {
      throw new BadRequestException('List battles is access denied');
    }

    const battle = await super.updateOne({ id: data.id, open: true }, { open: false, players: 2 });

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

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: data.account.id },
        update: { inGame: true, tickets: 0 },
      })
      .toPromise();

    return battle;
  }
}
