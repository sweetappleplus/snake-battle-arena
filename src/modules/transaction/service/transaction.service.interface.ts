import { ITransaction, ITransactionBase } from '../../../lib/interfaces/models/transaction.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { Currency } from '../../../lib/enums/common.enums';
import { IBaseServiceOptions } from '../../../lib/services/base/base.service.interface';

export interface ITransactionService {
  create(data: ITransactionCreate): Promise<ITransaction>;

  findOne(findData: ITransactionEntityQuery, options?: IBaseServiceOptions): Promise<ITransaction | undefined>;

  depositBalance(data: ISmartEvent, account: IAccount): Promise<ITransaction>;

  initOrder(data: ITransactionInit): Promise<ITransaction>;

  createdOrder(transactionHash: string): Promise<ITransaction>;

  withdrawal(data: ISmartEvent): Promise<ITransaction>;

  withdraw(data: ITransactionWithdraw, account: IAccount): Promise<ITransaction>;

  notSuccessTransaction(account: IAccount): Promise<ITransaction | undefined>;
}

export interface ITransactionCreate extends Omit<ITransactionBase, 'account'> {
  account: string;
}

export interface ITransactionInit extends Pick<ITransaction, 'id' | 'operation'> {}

export interface ITransactionWithdraw {
  currency: Currency;
  amount: number;
}

export interface ITransactionEntityQuery extends Partial<ITransactionBase> {
  id?: string;
  ids?: string[];
  updateDateBefore?: Date;
}
