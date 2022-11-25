import { IEntity } from '../entity.interface';
import { IAccount, IAccountShort } from './account.interface';
import { Currency } from '../../enums/common.enums';
import { IBattleGame, IBattleGameInfoBattle, IBattleGameOwnerBattle } from './battleGame.interface';

export interface IBattleBase {
  creator: IAccount & IAccountShort & string;
  amount: number;
  currency: Currency;
  open: boolean;
  party: number;
  winner: IAccount & IAccountShort & string;
  players: number;
  password?: string;
  commission?: boolean;
  battleGames?: IBattleGame[];
}

export interface IBattle extends IEntity, IBattleBase {}

export interface IBattleSite extends Pick<IBattle, 'id' | 'amount' | 'currency' | 'players' | 'createDate'> {
  creator: IAccountShort;
  rating?: number;
}

export interface IBattleInfoSite extends Omit<IBattle, 'creator' | 'winner' | 'password' | 'battleGames'> {
  creator: IAccountShort;
  winner: IAccountShort;
  battleGames: IBattleGameInfoBattle[];
}

export interface IBattleOwnerSite extends Pick<IBattle, 'id' | 'amount' | 'currency' | 'open' | 'createDate'> {
  battleGames: IBattleGameOwnerBattle[];
}
