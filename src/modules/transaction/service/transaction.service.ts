import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { Transaction } from './transaction.entity';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TRANSACTION_CLIENT } from '../transaction.constants';
import { ITransactionCreate, ITransactionService, ITransactionWithdraw } from './transaction.service.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';
import { getContractByToken, getTokenFromContract } from '../../../lib/utils/helpers/smart.helper';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { AccountPattern } from '../../../lib/enums/models/account.enums';
import { BattlePattern } from '../../../lib/enums/models/battle.enums';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';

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

  async withdraw(data: ITransactionWithdraw, account: IAccount): Promise<ITransaction> {
    const accountDb: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { id: account.id } })
      .toPromise();

    const accountBalance = BigInt(accountDb[data.currency]);
    const convertedAmount = BigInt(data.amount);

    if (accountDb.withdrawBlocked) {
      throw new BadRequestException('withdraw blocked');
    }

    if (accountBalance < convertedAmount) {
      throw new BadRequestException('insufficient funds');
    }

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: account.id },
        update: {
          [data.currency]: Number(accountBalance - convertedAmount),
          withdrawBlocked: true,
        },
      })
      .toPromise();

    const transaction: ITransaction = await super.create({
      account: account.id,
      amount: BigInt(data.amount),
      currency: data.currency,
      type: TransactionType.WITHDRAW,
      status: TransactionStatusType.AWAIT,
    });

    this.createOrder(data, account, transaction);

    return transaction;
  }

  async createOrder(data: ITransactionWithdraw, account: IAccount, transaction: ITransaction) {
    const commission = await this.client
      .send(BattlePattern.FIND_COMMISSION, {
        account: account.id,
        currency: data.currency,
      })
      .toPromise();

    // console.log('commission', commission);

    const currency = getContractByToken(data.currency);

    const order = await this.client
      .send(SmartStatsEventPattern.WITHDRAW_BALANCE, {
        walletAddress: account.walletAddress,
        amount: data.amount.toString(),
        commission: commission.toString(),
        currency,
      })
      .toPromise();

    // console.log('order', order);

    if (order) {
      await super.updateOne(
        { id: transaction.id },
        {
          operation: order.transactionHash,
          status: TransactionStatusType.INIT,
        },
      );
    }
  }

  async createdOrder(data: ISmartEvent): Promise<ITransaction> {
    const { recipient: walletAddress } = data.returnValues;

    const accountDb: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { walletAddress } })
      .toPromise();

    return await super.updateOne(
      { status: TransactionStatusType.INIT },
      {
        id: accountDb.id,
        status: TransactionStatusType.CREATED,
      },
    );
  }

  async withdrawal(data: ISmartEvent): Promise<ITransaction> {
    const { recipient: walletAddress } = data.returnValues;

    // const accountDb: IAccount = await this.client
    //   .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { walletAddress } })
    //   .toPromise();

    const accountDb: IAccount = await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { walletAddress },
        update: {
          withdrawBlocked: false,
        },
      })
      .toPromise();

    return await super.updateOne(
      { status: TransactionStatusType.CREATED },
      {
        id: accountDb.id,
        status: TransactionStatusType.SUCCESS,
      },
    );
  }
}
