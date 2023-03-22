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
import { SmartEventPattern, SmartEventType } from '../../../lib/enums/models/smart-event.enums';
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

  private _currentOrderHash: { timeout: any; hash: string } = { timeout: undefined, hash: undefined };

  get currentOrderHash() {
    return this._currentOrderHash.hash;
  }

  set currentOrderHash(hash: string) {
    clearTimeout(this._currentOrderHash.timeout);
    this._currentOrderHash.hash = hash;
    this._currentOrderHash.timeout = setTimeout(() => {
      this._currentOrderHash.hash = undefined;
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
    this.accountBalance = BigInt(await this.web3.eth.getBalance(this.ownerAddress));

    const accountBalanceFromWei = parseFloat(this.web3.utils.fromWei(this.accountBalance.toString()));
    const minBalanceFromWei = parseFloat(this.web3.utils.fromWei(this.minBalance.toString()));
    this.logger.log(
      `Admin balance =>  ${accountBalanceFromWei}, left ~ ${accountBalanceFromWei / minBalanceFromWei} transactions`,
    );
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
    }
  }

  protected async checkTransactions() {
    while (true) {
      if (!this.currentOrderHash && this.accountBalance >= this.minBalance) {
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
            const order = await this.createOrder(this.prepareTransaction(transaction));

            await this.client
              .send(TransactionPattern.UPDATE_ONE, {
                query: { id: transaction.id },
                update: {
                  operation: order.transactionHash,
                  status: TransactionStatusType.INIT,
                },
              })
              .toPromise();

            this.currentOrderHash = order.transactionHash;
          } catch (e) {
            this.currentOrderHash = null;
            this.logger.error(
              `ERROR: ${JSON.stringify(e)}.\n` + 'Service: smart-stats\n' + 'Method: createOrder.\n' + `Exception:${e}`,
            );

            // await this.setExpiredOrder(transaction.account.walletAddress);

            if (/Transaction has been reverted by the EVM/.test(e.message) && e.receipt) {
              // const tokens = this.configService.get('web3.tokens');
              // const currency = tokens[transaction.currency];
              //
              // const smartEvent: ISmartEvent = await this.client
              //   .send(SmartEventPattern.FIND_ONE, {
              //     query: {
              //       event: SmartEventType.CREATE_ORDER,
              //       recipient: transaction.account.walletAddress,
              //       amountRecipient: transaction.amount,
              //       amountCommision: transaction.commission,
              //       currency,
              //     },
              //   })
              //   .toPromise();
              //
              // if (smartEvent && !_.isEmpty(smartEvent)) {
              //   await this.client
              //     .send(TransactionPattern.UPDATE_ONE, {
              //       query: {
              //         id: transaction.id,
              //       },
              //       update: { operation: smartEvent.transactionHash, status: TransactionStatusType.CREATED },
              //     })
              //     .toPromise();
              // } else {
              //   await this.setExpiredOrder(transaction.account.walletAddress);
              //
              //   // await this.client
              //   //   .send(TransactionPattern.UPDATE_ONE, {
              //   //     query: {
              //   //       id: transaction.id,
              //   //     },
              //   //     update: { status: TransactionStatusType.AWAIT_EXPIRED },
              //   //   })
              //   //   .toPromise();
              // }
            }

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

  async createOrder(data: ISmartWithdraw) {
    const { walletAddress, amount, commission, currency } = data;
    this.logger.log(data);

    let encoded;

    if (currency) {
      encoded = this.contract.methods
        .createOrder(walletAddress, amount, this.ownerAddress, commission, currency)
        .encodeABI();
    } else {
      encoded = this.contract.methods.createOrder(walletAddress, amount, this.ownerAddress, commission).encodeABI();
    }

    const block = await this.web3.eth.getBlock('latest');
    let gasLimit = _.round(block.gasLimit / block.transactions.length);

    if (gasLimit === Infinity || !gasLimit) {
      gasLimit = 500000;
    }

    const txCount = await this.web3.eth.getTransactionCount(this.ownerAddress, 'latest');

    const tx = {
      gas: gasLimit,
      gasPrice: 15000000000,
      from: this.ownerAddress,
      to: this.contractConfig.address,
      data: encoded,
      nonce: txCount,
    };

    this.logger.log(tx);

    const signed = await this.web3.eth.accounts.signTransaction(tx, this.ownerPrivateKey);
    return this.web3.eth.sendSignedTransaction(signed.rawTransaction);
  }

  // private async setExpiredOrder(address: string) {
  //   const orders = await this.contract.methods.orders('0x0AC461FA068893295dEe8267A76cADd71BC6fbfC').call();
  //   const encoded = this.contract.methods.setExpiredOrder(address).encodeABI();
  //
  //   const block = await this.web3.eth.getBlock('latest');
  //   let gasLimit = _.round(block.gasLimit / block.transactions.length);
  //
  //   if (gasLimit === Infinity || !gasLimit) {
  //     gasLimit = 500000;
  //   }
  //
  //   const txCount = await this.web3.eth.getTransactionCount(this.ownerAddress, 'latest');
  //
  //   const tx = {
  //     gas: gasLimit,
  //     gasPrice: 15000000000,
  //     from: this.ownerAddress,
  //     to: this.contractConfig.address,
  //     data: encoded,
  //     nonce: txCount,
  //   };
  //
  //   const signed = await this.web3.eth.accounts.signTransaction(tx, this.ownerPrivateKey);
  //   return this.web3.eth.sendSignedTransaction(signed.rawTransaction);
  // }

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

        if (currentBlock - fromBlock > 3000) {
          toBlock = fromBlock + 2000;
        } else {
          toBlock = currentBlock - 1;
        }

        if (fromBlock !== toBlock && fromBlock < toBlock) {
          const smarts = await this.contract.getPastEvents('AllEvents', { fromBlock, toBlock });
          await Promise.all(
            _.map(smarts, async (smart) => {
              try {
                await this.client
                  .send(SmartEventPattern.CREATE, {
                    externalId: smart.id,
                    transactionHash: smart.transactionHash,
                    blockNumber: smart.blockNumber,
                    event: smart.event,
                    ...smart.returnValues,
                  })
                  .toPromise();
              } catch (e) {}
              this.logger.log(smart);
              if (_.includes(_.values(SmartEventType), smart.event)) {
                if (smart.transactionHash === this.currentOrderHash) {
                  this.currentOrderHash = null;
                }

                this.client.emit(SmartStatsEventPattern.NEW, smart).toPromise();
              }
            }),
          );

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

    this.contractConfig = this.configService.get('web3.contract');
    this.contract = new this.web3.eth.Contract(this.contractConfig.abi, this.contractConfig.address);

    this.minBalance = BigInt(this.web3.utils.toWei('0.0015'));
    this.ownerAddress = this.configService.get('web3.wallet.address');
    this.ownerPrivateKey = this.configService.get('web3.wallet.privateKey');
    this.web3.eth.accounts.wallet.add(this.ownerPrivateKey);
    this.web3.defaultAccount = this.ownerAddress;
  }
}
