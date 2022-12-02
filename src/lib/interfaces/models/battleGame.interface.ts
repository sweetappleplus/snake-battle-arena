import { IEntity } from '../entity.interface';
import { IAccount, IAccountShort } from './account.interface';
import { IBattle } from './battle.interface';

export interface IBattleGameBase {
  battle: string & IBattle;
  account: string & IAccount & IAccountShort;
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

export interface IBattleGameSite extends Omit<IBattleGame, 'battle' | 'account'> {}

export interface IBattleGameOwnerBattle
  extends Pick<IBattleGameSite, 'id' | 'score' | 'winner' | 'finish' | 'start' | 'leave' | 'rating'> {
  account: IAccountShort;
}

export interface IBattleGameInfoBattle extends Omit<IBattleGame, 'account' | 'battle'> {
  account: IAccountShort;
}
