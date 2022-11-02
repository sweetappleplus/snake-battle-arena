import { Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { Transaction } from './transaction.entity';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TRANSACTION_CLIENT } from '../transaction.constants';
import { ITransactionCreate, ITransactionService } from './transaction.service.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { TransactionType } from '../../../lib/enums/transaction.enums';
import { getTokenFromContract } from '../../../lib/utils/helpers/smart.helper';
import { IAccount } from '../../../lib/interfaces/models/account.interface';

@Injectable()
export class TransactionService extends BaseService<ITransaction, Transaction> implements ITransactionService {
  constructor(
    @Inject(TRANSACTION_CLIENT) protected client: ClientProxy,
    @InjectRepository(Transaction) protected repository: Repository<Transaction>,
  ) {
    super();
  }

  async create(data: ITransactionCreate) {
    return super.create(data);
  }

  depositBalance(data: ISmartEvent, account: IAccount) {
    return super.create({
      operation: data.transactionHash,
      account: account.id,
      amount: BigInt(data.returnValues.amount),
      currency: getTokenFromContract(data.returnValues.currency),
      type: TransactionType.REPLENISH,
    });
  }
}
