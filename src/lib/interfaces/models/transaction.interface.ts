import { IEntity } from '../entity.interface';
import { IAccount } from './account.interface';
import { TransactionStatusType, TransactionType } from '../../enums/transaction.enums';
import { Currency } from '../../enums/common.enums';

export interface ITransactionBase {
  operation?: string;
  account: string & IAccount;
  amount: number;
  commission?: number;
  currency: Currency;
  type: TransactionType;
  status?: TransactionStatusType;
}

export interface ITransaction extends IEntity, ITransactionBase {}
