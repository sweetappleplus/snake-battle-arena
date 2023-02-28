import { IWalletAddressField } from '../wallet-address-field.interface';
import { ILangField } from '../lang-field.interface';
import { IBlockedField } from '../blocked-field.inteface';
import { IEntity } from '../entity.interface';

export interface IAccountBase extends IWalletAddressField, IBlockedField, ILangField {
  avatarId?: string;
  nickname: string;
  rating: number;
  snk: number;
  esnk: number;
  bnb: number;
  ebnb: number;
  busd: number;
  ebusd: number;
  tickets: number;
  wins: number;
  loses: number;
  draws: number;
  games: number;
  listGame: number;
  firstGame: number;
  withdrawBlocked: boolean;
  inGame: boolean;
}

export interface IAccount extends IEntity, IAccountBase {}

export interface IAccountShort extends Pick<IAccount, 'id' | 'nickname'> {}
