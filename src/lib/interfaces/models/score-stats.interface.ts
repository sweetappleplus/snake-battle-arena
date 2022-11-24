import { IEntity } from '../entity.interface';
import { IBattle } from './battle.interface';
import { IAccount, IAccountShort } from './account.interface';
import { IBattleGame } from './battleGame.interface';

export interface IScoreStatsBase {
  battle: string | IBattle;
  battleGame: string | IBattleGame;
  account: string | IAccount | IAccountShort;
  score: number;
  start_time: Date;
}

export interface IScoreStats extends IScoreStatsBase, IEntity {}
