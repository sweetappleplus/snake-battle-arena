import { IEntity } from '../entity.interface';
import { IAccount } from './account.interface';
import { Currency } from '../../enums/common.enums';

export interface IBattleBase {
  creator: string | IAccount;
  amount: number;
  currency: Currency;
  open: boolean;
  party: number;
  winner: string | IAccount;
  players: number;
  password?: string;
  commission?: boolean;
}

export interface IBattle extends IEntity, IBattleBase {}
