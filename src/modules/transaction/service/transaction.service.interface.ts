import { ITransaction, ITransactionBase } from '../../../lib/interfaces/models/transaction.interface';

export interface ITransactionService {
  create(data: ITransactionCreate): Promise<ITransaction>;
}

export interface ITransactionCreate extends ITransactionBase {}
