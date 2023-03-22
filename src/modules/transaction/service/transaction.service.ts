import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseService } from '../../../lib/services/base/base.service';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { Transaction } from './transaction.entity';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { FindConditions, In, JoinOptions, LessThan, Not, Repository } from 'typeorm';
import { TRANSACTION_CLIENT } from '../transaction.constants';
import {
  ITransactionCreate,
  ITransactionEntityQuery,
  ITransactionService,
  ITransactionUpdate,
  ITransactionWithdraw,
} from './transaction.service.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { AccountPattern } from '../../../lib/enums/models/account.enums';
import { BattlePattern } from '../../../lib/enums/models/battle.enums';
import * as _ from 'lodash';
import { ConfigService } from '@nestjs/config';
import { IBaseServiceOptions } from '../../../lib/services/base/base.service.interface';

@Injectable()
export class TransactionService extends BaseService<ITransaction, Transaction> implements ITransactionService {
  constructor(
    private readonly configService: ConfigService,
    @Inject(TRANSACTION_CLIENT) protected client: ClientProxy,
    @InjectRepository(Transaction) protected repository: Repository<Transaction>,
  ) {
    super();
  }

  async create(data: ITransactionCreate) {
    return super.create(data);
  }

  async findMany(findData: ITransactionEntityQuery): Promise<ITransaction[]> {
    const query = await this.makeQuery(findData);
    return this.repository.find(query);
  }

  async updateOne(findData: ITransactionEntityQuery, data: ITransactionUpdate): Promise<ITransaction> {
    return super.updateOne(findData, data);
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

    return super.create({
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
  }

  async createdOrder(data: ISmartEvent): Promise<ITransaction> {
    return super.updateOne(
      {
        operation: data.transactionHash,
      },
      {
        status: TransactionStatusType.CREATED,
      },
    );
  }

  async expired(data: ISmartEvent): Promise<ITransaction> {
    const { recipient: walletAddress } = data.returnValues;

    const accountDb: IAccount = await this.client
      .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { walletAddress } })
      .toPromise();

    // todo возврат средств

    return super.updateOne(
      { account: accountDb.id, status: TransactionStatusType.AWAIT_EXPIRED },
      {
        status: TransactionStatusType.EXPIRED,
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

  async notSuccessTransaction(account: IAccount) {
    return this.repository.findOne({
      account: account.id,
      status: Not(TransactionStatusType.SUCCESS),
      type: TransactionType.WITHDRAW,
    });
  }

  protected async makeQuery(findData: ITransactionEntityQuery) {
    const query: FindConditions<Transaction> = {};

    if (findData.id) {
      query.id = findData.id;
    }

    if (findData.ids) {
      query.id = In(findData.ids);
    }

    if (findData.operation) {
      query.operation = findData.operation;
    }

    if (findData.account) {
      query.account = findData.account;
    }

    if (findData.amount) {
      query.amount = findData.amount;
    }

    if (findData.commission) {
      query.commission = findData.commission;
    }

    if (findData.currency) {
      query.currency = findData.currency;
    }

    if (findData.type) {
      query.type = findData.type;
    }

    if (findData.status) {
      query.status = findData.status;
    }

    if (findData.updateDateBefore) {
      query.updateDate = LessThan(findData.updateDateBefore);
    }

    return query;
  }

  protected makeJoin(options?: IBaseServiceOptions) {
    if (!options?.include) {
      return;
    }

    const join: JoinOptions = { alias: 'transaction' };
    if (_.some(options.include, (value) => value === 'account')) {
      join.leftJoinAndSelect = { ...(join.leftJoinAndSelect || {}), account: 'transaction.account' };
    }

    return join;
  }
}
