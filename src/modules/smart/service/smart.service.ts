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
import { SmartEventType } from '../../../lib/enums/models/smart-event.enums';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { TransactionPattern } from '../../../lib/enums/models/transaction.enums';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';
import { Cron, CronExpression } from '@nestjs/schedule';
import moment from 'moment';

@Injectable()
export class SmartService extends BaseService<ISmart, Smart> implements ISmartService {
  private readonly logger: Logger = new Logger();
  private web3: Web3;
  private ownerAddress: string;
  private ownerPrivateKey: string;
  private accountBalance: bigint;
  private minBalance: bigint;
  private contractConfig: { address: string; abi: any };
  private contract;

  private _currentHash: { timeout: any; hash: string } = { timeout: undefined, hash: undefined };

  get currentHash() {
    return this._currentHash.hash;
  }

  set currentHash(hash: string) {
    clearTimeout(this._currentHash.timeout);
    this._currentHash.hash = hash;
    this._currentHash.timeout = setTimeout(() => {
      this._currentHash.hash = undefined;
    }, 1000 * 60);
  }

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

    await this.checkAccountBalance();
    this.checkTransactions();
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async checkAccountBalance() {
    try {
      this.accountBalance = BigInt(await this.web3.eth.getBalance(this.ownerAddress));

      const accountBalanceFromWei = parseFloat(this.web3.utils.fromWei(this.accountBalance.toString()));
      const minBalanceFromWei = parseFloat(this.web3.utils.fromWei(this.minBalance.toString()));
      this.logger.log(
        `Admin balance =>  ${accountBalanceFromWei}, left ~ ${accountBalanceFromWei / minBalanceFromWei} transactions`,
      );
    } catch (e) {
      this.logger.error(`Error checkAccountBalance => ${JSON.stringify(e)}`);
    }
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async checkInitTransaction() {
    const transactions: ITransaction[] = await this.client
      .send(TransactionPattern.FIND_MANY, {
        status: TransactionStatusType.INIT,
        type: TransactionType.WITHDRAW,
        updateDateBefore: moment().subtract(1, 'minutes').toDate(),
      })
      .toPromise();

    for (const transaction of transactions) {
      try {
        const externalTransaction = await this.web3.eth.getTransactionReceipt(transaction.operation);
        let status;
        if (externalTransaction?.status) {
          status = TransactionStatusType.CREATED;
        } else {
          status = TransactionStatusType.AWAIT;
        }

        await this.client
          .send(TransactionPattern.UPDATE_ONE, {
            query: { id: transaction.id },
            update: { status },
          })
          .toPromise();
      } catch (e) {
        this.logger.error(`Error checkInitTransaction => ${JSON.stringify(e)}`);
      }
    }
  }

  protected async checkTransactions() {
    while (true) {
      if (!this.currentHash && this.accountBalance >= this.minBalance) {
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
            let transactionUpdate = {};
            const data = this.prepareTransaction(transaction);
            const checkOrder = await this.contract.methods.orders(data.walletAddress).call();

            if (checkOrder && !checkOrder.isExpired && !this.isFailCheckOrder(checkOrder)) {
              const condition =
                checkOrder.amountRecipient === data.amount &&
                checkOrder.amountCommision === data.commission &&
                checkOrder.currency === data.currency;

              if (condition) {
                transactionUpdate = { status: TransactionStatusType.CREATED };
              } else {
                try {
                  const expireOrder = await this.setExpiredOrder(data.walletAddress);
                  this.currentHash = expireOrder.transactionHash;
                } catch (e) {
                  this.logger.error(
                    `ERROR: ${JSON.stringify(e)}.\n` +
                      'Service: smart-stats\n' +
                      'Method: setExpiredOrder.\n' +
                      `Exception:${e}`,
                  );
                }
              }
            } else {
              const order = await this.createOrder(data);
              this.currentHash = order.transactionHash;

              transactionUpdate = {
                operation: order.transactionHash,
                status: TransactionStatusType.INIT,
              };
            }

            await this.client
              .send(TransactionPattern.UPDATE_ONE, {
                query: { id: transaction.id },
                update: transactionUpdate,
              })
              .toPromise();
          } catch (e) {
            this.currentHash = null;
            this.logger.error(
              `ERROR: ${JSON.stringify(e)}.\n` + 'Service: smart-stats\n' + 'Method: createOrder.\n' + `Exception:${e}`,
            );

            await new Promise((resolve) => setTimeout(resolve, 5000));
          }
        }
      }

      await new Promise((res) => setTimeout(res, 1000));
    }
  }

  private prepareTransaction(transaction: ITransaction): ISmartWithdraw {
    const tokens = this.configService.get('web3.tokens');
    const currency = tokens[transaction.currency];

    return {
      walletAddress: transaction.account.walletAddress,
      amount: BigInt(transaction.amount).toString(),
      commission: BigInt(transaction.commission).toString(),
      currency,
    };
  }

  protected async sendSignedTransaction(contractMethod) {
    // const block = await this.web3.eth.getBlock('latest');
    // let gasLimit = _.round(block.gasLimit / block.transactions.length);
    //
    // if (gasLimit === Infinity || !gasLimit) {
    //   gasLimit = 500000;
    // }

    const gas = await contractMethod.estimateGas({ from: this.ownerAddress });
    const gasPrice = await this.web3.eth.getGasPrice();

    const txCount = await this.web3.eth.getTransactionCount(this.ownerAddress, 'latest');

    const tx = {
      gas: gas,
      gasPrice: gasPrice,
      from: this.ownerAddress,
      to: this.contractConfig.address,
      data: contractMethod.encodeABI(),
      nonce: txCount,
    };

    this.logger.log('sendSignedTransaction tx => ' + JSON.stringify(tx));

    const signed = await this.web3.eth.accounts.signTransaction(tx, this.ownerPrivateKey);
    return this.web3.eth.sendSignedTransaction(signed.rawTransaction);
  }

  private async setExpiredOrder(address: string) {
    try {
      const expiredOrder = this.contract.methods.setExpiredOrder(address);

      return this.sendSignedTransaction(expiredOrder);
    } catch (e) {
      this.logger.error(`Error sendSignedTransaction => ${JSON.stringify(e)}`);
    }
  }

  async createOrder(data: ISmartWithdraw) {
    try {
      const { walletAddress, amount, commission, currency } = data;
      this.logger.log('createOrder data => ' + JSON.stringify(data));

      let createOrder;

      if (currency) {
        createOrder = this.contract.methods.createOrder(walletAddress, amount, this.ownerAddress, commission, currency);
      } else {
        createOrder = this.contract.methods.createOrder(walletAddress, amount, this.ownerAddress, commission);
      }

      return this.sendSignedTransaction(createOrder);
    } catch (e) {
      this.logger.error(`Error sendSignedTransaction => ${JSON.stringify(e)}`);
    }
  }

  private async listenEvents() {
    let fromBlock = await this.initFromBlock();

    let toBlock = fromBlock;
    while (true) {
      try {
        const currentBlock = await this.web3.eth.getBlockNumber();
        if (!currentBlock) {
          await new Promise((resolve) => setTimeout(resolve, 5000));
          continue;
        }

        if (currentBlock - fromBlock > 100) {
          toBlock = fromBlock + 100;
        } else {
          toBlock = currentBlock - 1;
        }

        if (fromBlock !== toBlock && fromBlock < toBlock) {
          const smarts = await this.contract.getPastEvents('AllEvents', { fromBlock, toBlock });

          if (smarts?.length) {
            for (const smart of smarts) {
              this.logger.log('listenWeb3Events smart => ' + JSON.stringify(smart));
              if (_.includes(_.values(SmartEventType), smart.event)) {
                if (smart.transactionHash === this.currentHash) {
                  this.currentHash = null;
                }

                this.client.emit(SmartStatsEventPattern.NEW, smart).toPromise();
              }
            }
          }

          await this.updateOne({}, { lastBlock: toBlock + 1 });

          fromBlock = toBlock + 1;
        }
      } catch (e) {
        this.logger.error(
          `ERROR: ${JSON.stringify(e)}.\n` +
            'Service: smart-stats\n' +
            'Method: listenWeb3Events.\n' +
            `Exception:${e}`,
        );
      }
      await new Promise((res) => setTimeout(res, 1000));
    }
  }

  private async initFromBlock() {
    let model = await this.repository.findOne({});
    if (!model) {
      try {
        const currentBlockNumber = await this.web3.eth.getBlockNumber();
        model = await this.create({ lastBlock: currentBlockNumber });
      } catch (e) {
        this.logger.error(`Error getBlockNumber => ${JSON.stringify(e)}`);
      }
    }

    return model.lastBlock;
  }

  private isFailCheckOrder(order) {
    const failData = {
      amountRecipient: '0',
      recipientCommision: '0x0000000000000000000000000000000000000000',
      amountCommision: '0',
      currency: '0x0000000000000000000000000000000000000000',
    };

    return _.isEqual(failData, _.pick(order, ['amountRecipient', 'recipientCommision', 'amountCommision', 'currency']));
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

    this.contractConfig = this.configService.get('web3.contract');
    this.contract = new this.web3.eth.Contract(this.contractConfig.abi, this.contractConfig.address);

    this.minBalance = BigInt(this.web3.utils.toWei('0.0015'));
    this.ownerAddress = this.configService.get('web3.wallet.address');
    this.ownerPrivateKey = this.configService.get('web3.wallet.privateKey');
    this.web3.eth.accounts.wallet.add(this.ownerPrivateKey);
    this.web3.defaultAccount = this.ownerAddress;
  }
}
