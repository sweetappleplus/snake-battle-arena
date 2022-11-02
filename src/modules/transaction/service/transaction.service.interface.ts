import { ITransaction, ITransactionBase } from '../../../lib/interfaces/models/transaction.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';

export interface ITransactionService {
  create(data: ITransactionCreate): Promise<ITransaction>;

  depositBalance(data: ISmartEvent): Promise<ITransaction>;
}

export interface ITransactionCreate extends ITransactionBase {}
