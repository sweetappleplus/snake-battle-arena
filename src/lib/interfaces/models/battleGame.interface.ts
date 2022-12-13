import { IEntity } from '../entity.interface';
import { IAccount } from './account.interface';
import { IBattle } from './battle.interface';

export interface IBattleGameBase {
  battle: string | IBattle;
  account: string | IAccount;
  score: number;
  winner: boolean;
  finish: boolean;
  start: boolean;
  leave: boolean;
  rejection?: number;
  received_score: number;
  duration: number;
  start_time?: Date;
  rating: number;
}

export interface IBattleGame extends IEntity, IBattleGameBase {}
