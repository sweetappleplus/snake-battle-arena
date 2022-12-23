import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { Transaction } from './transaction.entity';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { TRANSACTION_CLIENT } from '../transaction.constants';
import { ITransactionCreate, ITransactionService, ITransactionWithdraw } from './transaction.service.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { AccountPattern } from '../../../lib/enums/models/account.enums';
import { BattlePattern } from '../../../lib/enums/models/battle.enums';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';
import * as _ from 'lodash';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class TransactionService extends BaseService<ITransaction, Transaction> implements ITransactionService {
  constructor(
    private readonly configService: ConfigService,
    @Inject(TRANSACTION_CLIENT) protected client: ClientProxy,
    @InjectRepository(Transaction) protected repository: Repository<Transaction>,
  ) {
    super();
  }

  async onApplicationBootstrap(): Promise<void> {
    while (true) {
      const transaction: ITransaction = await this.repository.findOne(
        {
          status: TransactionStatusType.AWAIT,
          type: TransactionType.WITHDRAW,
        },
        {
          select: ['id'],
        },
      );

      if (transaction) {
        let order;
        while (!order) {
          order = await this.createOrder(transaction.id);
        }
      }

      await new Promise((resolve) => setTimeout(resolve, 1000 * 60)); // минута
    }
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async tryReCreateOrder() {
    const limit = 10;
    let page = 1;

    while (true) {
      const transactions: ITransaction[] = await this.repository.find({
        where: {
          status: TransactionStatusType.AWAIT,
          type: TransactionType.WITHDRAW,
        },
        select: ['id'],
        skip: limit * (page - 1),
        take: limit,
      });

      if (!transactions.length) {
        break;
      }

      for (const transaction of transactions) {
        await this.createOrder(transaction.id);
      }

      page++;
    }
  }

  async create(data: ITransactionCreate) {
    return super.create(data);
  }

  depositBalance(data: ISmartEvent, account: IAccount) {
    const tokens = this.configService.get('web3.tokens');
    let currency = _.findKey(tokens, (contract: string) => contract === data.returnValues.currency);

    if (!currency) currency = 'bnb';
    const { bnb, snk, busd } = account;

    return super.create({
      operation: data.transactionHash,
      account: account.id,
      amount: BigInt(data.returnValues.amount),
      currency,
      type: TransactionType.REPLENISH,
      bnb,
      snk,
      busd,
    });
  }

  async withdraw(data: ITransactionWithdraw, account: IAccount): Promise<ITransaction> {
    const accountBalance = BigInt(account[data.currency]);
    const convertedAmount = BigInt(data.amount);

    if (account.withdrawBlocked) {
      throw new BadRequestException('Withdraw blocked');
    }

    if (accountBalance < convertedAmount) {
      throw new BadRequestException('Insufficient funds');
    }

    const { bnb, snk, busd } = await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: account.id },
        update: {
          [data.currency]: Number(accountBalance - convertedAmount),
          withdrawBlocked: true,
        },
      })
      .toPromise();

    const commission = await this.client
      .send(BattlePattern.FIND_COMMISSION, {
        account: account.id,
        currency: data.currency,
      })
      .toPromise();

    const transaction: ITransaction = await super.create({
      account: account.id,
      amount: BigInt(data.amount),
      currency: data.currency,
      type: TransactionType.WITHDRAW,
      status: TransactionStatusType.AWAIT,
      commission,
      bnb,
      snk,
      busd,
    });

    this.createOrder(transaction.id);

    return transaction;
  }

  async createOrder(id: string) {
    const transaction = await this.repository.findOne(id, {
      relations: ['account'],
    });

    const tokens = this.configService.get('web3.tokens');
    const currency = tokens[transaction.currency];

    const order = await this.client
      .send(SmartStatsEventPattern.WITHDRAW_BALANCE, {
        walletAddress: transaction.account.walletAddress,
        amount: BigInt(transaction.amount).toString(),
        commission: BigInt(transaction.commission).toString(),
        currency,
      })
      .toPromise();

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
    const { recipient: walletAddress, amountRecipient: amount } = data.returnValues;

    const accountDb: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { walletAddress } })
      .toPromise();

    return super.updateOne(
      {
        status: TransactionStatusType.INIT,
        account: accountDb.id,
        amount,
      },
      {
        status: TransactionStatusType.CREATED,
      },
    );
  }

  async withdrawal(data: ISmartEvent): Promise<ITransaction> {
    const { recipient: walletAddress, amountRecipient: amount } = data.returnValues;

    const accountDb: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { walletAddress } })
      .toPromise();

    const transaction = await super.updateOne(
      { account: accountDb.id, amount, status: TransactionStatusType.CREATED },
      {
        status: TransactionStatusType.SUCCESS,
      },
    );

    const existsTransaction: ITransaction = await this.repository.findOne(
      {
        account: accountDb.id,
        status: Not(TransactionStatusType.SUCCESS),
        type: TransactionType.WITHDRAW,
      },
      {
        select: ['id'],
      },
    );

    await this.client
      .send(AccountPattern.UPDATE_ONE, {
        query: { id: accountDb.id },
        update: {
          withdrawBlocked: !_.isEmpty(existsTransaction),
        },
      })
      .toPromise();

    return transaction;
  }
}
