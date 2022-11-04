import { ITransaction, ITransactionBase } from '../../../lib/interfaces/models/transaction.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';

export interface ITransactionService {
  create(data: ITransactionCreate): Promise<ITransaction>;

  depositBalance(data: ISmartEvent, account: IAccount): Promise<ITransaction>;
}

export interface ITransactionCreate extends ITransactionBase {}
