import { Inject, Injectable, Logger } from '@nestjs/common';
import Web3 from 'web3';
import { BaseService } from '../../../lib/services/base/base.service';
import { ISmart } from '../../../lib/interfaces/models/smart.interface';
import { Smart } from './smart.entity';
import { ISmartService, ISmartWithdraw } from './smart.service.interface';
import { SMART_CLIENT } from '../smart.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import _ from 'lodash';
import { ConfigService } from '@nestjs/config';
import stringify from 'json-stringify-pretty-compact';
import { SmartEventContractType, SmartEventType } from '../../../lib/enums/models/smart-event.enums';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { TransactionEventPattern, TransactionPattern } from '../../../lib/enums/models/transaction.enums';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class SmartService extends BaseService<ISmart, Smart> implements ISmartService {
  private readonly logger: Logger = new Logger();
  private web3: Web3;
  private ownerAddress: string;
  private ownerPrivateKey: string;
  private accountBalance: string;
  private minBalance: string;
  private currentOrder: ISmartWithdraw | null;

  constructor(
    private readonly configService: ConfigService,
    @Inject(SMART_CLIENT) protected client: ClientProxy,
    @InjectRepository(Smart) protected repository: Repository<Smart>,
  ) {
    super();
  }

  async onApplicationBootstrap(): Promise<void> {
    await this.connectWeb3();

    this.listenEvents();
    await super.onApplicationBootstrap();

    this.checkTransactions();
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async checkAccountBalance() {
    this.accountBalance = await this.web3.eth.getBalance(this.ownerAddress);
    if (this.accountBalance <= this.minBalance) {
      // telegram
    }
  }

  protected async checkTransactions() {
    await this.checkAccountBalance();

    while (true) {
      if (!this.currentOrder && this.minBalance >= this.accountBalance) {
        const transaction: ITransaction = await this.client
          .send(TransactionPattern.FIND_ONE, {
            query: {
              status: TransactionStatusType.AWAIT,
              type: TransactionType.WITHDRAW,
            },
            options: {
              include: ['account'],
            },
          })
          .toPromise();

        if (transaction.id) {
          try {
            await this.createOrder(this.prepareTransaction(transaction));
          } catch (e) {}
        }
      }

      await new Promise((res) => setTimeout(res, 1000));
    }
  }

  private prepareTransaction(transaction: ITransaction): ISmartWithdraw {
    const tokens = this.configService.get('web3.tokens');
    const currency = tokens[transaction.currency];

    return {
      transaction: transaction.id,
      walletAddress: transaction.account.walletAddress,
      amount: BigInt(transaction.amount).toString(),
      commission: BigInt(transaction.commission).toString(),
      currency,
    };
  }

  async createOrder(data: ISmartWithdraw) {
    const { walletAddress, amount, commission, currency } = data;

    this.logger.log('create order', data);
    this.currentOrder = data;

    const ownerAddress = this.configService.get('web3.wallet.address');
    const ownerPrivateKey = this.configService.get('web3.wallet.privateKey');

    const contracts = this.configService.get('web3.contracts');
    const abis = this.configService.get('web3.ABIs');

    this.web3.eth.accounts.wallet.add(ownerPrivateKey);
    this.web3.defaultAccount = ownerAddress;

    const contract = new this.web3.eth.Contract(
      abis[SmartEventContractType.SNAKE_BATTLE],
      contracts[SmartEventContractType.SNAKE_BATTLE],
      {
        from: this.web3.eth.defaultAccount,
      },
    );

    let order;
    let encoded;

    let attempt = 0;

    while (!order) {
      try {
        if (currency) {
          encoded = contract.methods.createOrder(walletAddress, amount, ownerAddress, commission, currency).encodeABI();
        } else {
          encoded = contract.methods.createOrder(walletAddress, amount, ownerAddress, commission).encodeABI();
        }

        const block = await this.web3.eth.getBlock('latest');
        let gasLimit = _.round(block.gasLimit / block.transactions.length);

        if (gasLimit === Infinity || !gasLimit) {
          gasLimit = 500000;
        }

        const txCount = await this.web3.eth.getTransactionCount(ownerAddress, 'latest');

        const tx = {
          gas: gasLimit,
          gasPrice: 15000000000,
          from: ownerAddress,
          to: contracts[SmartEventContractType.SNAKE_BATTLE],
          data: encoded,
          nonce: txCount,
        };

        this.logger.log(tx);

        const signed = await this.web3.eth.accounts.signTransaction(tx, ownerPrivateKey);
        order = await this.web3.eth.sendSignedTransaction(signed.rawTransaction);

        this.client
          .emit(TransactionEventPattern.INIT_ORDER, {
            id: data.transaction,
            operation: order.transactionHash,
          })
          .toPromise();

        this.currentOrder = {
          transactionHash: order.transactionHash,
          ...this.currentOrder,
        };
      } catch (e) {
        const stringError = stringify(e);
        this.logger.error(
          `ERROR: ${JSON.stringify(e)}.\n` +
            'Service: smart-stats\n' +
            'Method: createOrder.\n' +
            `Exception:${stringError === '{}' ? e : stringError}`,
        );

        const gasLimitError = /gasLimit/gi.test(e.message);
        const infinityError = /infinity/gi.test(e.message);
        const smartError = !_.isEmpty(e.receipt);
        const nullData = _.isEmpty(e.data);

        // если ошибка не связана с газом (gasLimit), Infinity (тоже газ) и со смартом (в ответе есть receipt)
        if (!gasLimitError && !infinityError && !smartError && !nullData) {
          // await this.reConnectWEb3Smart();
        }

        const ms = attempt * 1000 <= 5000 ? 5000 : attempt * 1000; // попытка умноженная на секунду, но не менее 5 секунд
        await new Promise((resolve) => setTimeout(resolve, ms));
        attempt++;
      }
    }
    return order;
  }

  private async listenEvents() {
    const contracts = this.configService.get('web3.contracts');
    const abis = this.configService.get('web3.ABIs');

    let fromBlock = await this.initFromBlock();

    let toBlock = fromBlock;
    while (true) {
      try {
        const currentBlock = await this.web3.eth.getBlockNumber();

        if (currentBlock - fromBlock > 3000) {
          toBlock = fromBlock + 2000;
        } else {
          toBlock = currentBlock - 1;
        }

        if (toBlock <= 0) toBlock = 2000;

        if (fromBlock !== toBlock && fromBlock < toBlock) {
          await Promise.all(
            _.map(_.keys(contracts), async (name) => {
              const contract = new this.web3.eth.Contract(abis[name], contracts[name]);
              const smarts = await contract.getPastEvents('AllEvents', { fromBlock, toBlock });
              if (smarts?.length) {
                for (const smart of smarts) {
                  this.logger.log(smart);
                  if (_.includes(_.values(SmartEventType), smart.event)) {
                    const conditionCreatedCurrentOrder =
                      smart.event === SmartEventType.CREATE_ORDER &&
                      smart.transactionHash === this.currentOrder.transactionHash;

                    if (conditionCreatedCurrentOrder) {
                      this.currentOrder = null;
                    }

                    this.client.emit(SmartStatsEventPattern.NEW, smart).toPromise();
                  }
                }
              }
            }),
          );

          await this.updateOne({}, { lastBlock: toBlock + 1 });

          fromBlock = toBlock + 1;
        }
      } catch (e) {
        const stringError = stringify(e);
        this.logger.error(
          `ERROR: ${JSON.stringify(e)}.\n` +
            'Service: smart-stats\n' +
            'Method: listenWeb3Events.\n' +
            `Exception:${stringError === '{}' ? e : stringError}`,
        );
      }
      await new Promise((res) => setTimeout(res, 1000));
    }
  }

  private async initFromBlock() {
    let model = await this.repository.findOne({});
    if (!model) {
      const currentBlockNumber = await this.web3.eth.getBlockNumber();
      model = await this.create({ lastBlock: currentBlockNumber });
    }

    return model.lastBlock;
  }

  private async connectWeb3(): Promise<void> {
    const url: string = this.configService.get('web3.url');

    if (!url) {
      this.logger.error('Smart stats urls is empty.');
      // await this.shutdownService.shutdown();
    }

    this.web3 = new Web3(url);
    this.logger.log(`Web3 smart connect to ${url}`);
    await this.web3.eth.net
      .isListening()
      .catch(async (e) =>
        this.logger.error(
          `ERROR: ${JSON.stringify(e)}.\n` + 'Service: smart-stats\n' + 'Method: connectWeb3.\n' + `Exception:${e}`,
        ),
      );

    this.minBalance = this.web3.utils.toWei('0.03');
    this.ownerAddress = this.configService.get('web3.wallet.address');
    this.ownerPrivateKey = this.configService.get('web3.wallet.privateKey');
    this.web3.eth.accounts.wallet.add(this.ownerPrivateKey);
    this.web3.defaultAccount = this.ownerAddress;
  }
}
