import { IEntity } from '../entity.interface';
import { IAccount } from './account.interface';
import { TransactionType } from '../../enums/transaction.enums';
import { Currency } from '../../enums/common.enums';

export interface ITransactionBase {
  operation?: string;
  account: string | IAccount;
  amount: bigint;
  commission?: number;
  currency: Currency;
  type: TransactionType;
}

export interface ITransaction extends IEntity, ITransactionBase {}
