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

@Injectable()
export class SmartService extends BaseService<ISmart, Smart> implements ISmartService {
  private readonly logger: Logger = new Logger();
  private web3Listen: Web3;
  private web3Smart: Web3;
  private listenRPCIndex: number = 0;
  private smartRPCIndex: number = 0;
  private currentBlock: number = 0;
  private lastBlock: number = 0;

  constructor(
    private readonly configService: ConfigService,
    @Inject(SMART_CLIENT) protected client: ClientProxy,
    @InjectRepository(Smart) protected repository: Repository<Smart>,
  ) {
    super();
  }

  async onApplicationBootstrap(): Promise<void> {
    await this.connectWeb3Listen();
    await this.connectWeb3Smart();

    this.listenEvents();
    await super.onApplicationBootstrap();
  }

  async createOrder(data: ISmartWithdraw) {
    const ownerAddress = this.configService.get('web3.wallet.address');
    const ownerPrivateKey = this.configService.get('web3.wallet.privateKey');

    const contracts = this.configService.get('web3.contracts');
    const abis = this.configService.get('web3.ABIs');

    const contract = new this.web3Smart.eth.Contract(
      abis[SmartEventContractType.SNAKE_BATTLE],
      contracts[SmartEventContractType.SNAKE_BATTLE],
      {
        from: this.web3Smart.eth.defaultAccount,
      },
    );

    this.logger.log(data);

    const { walletAddress, amount, commission, currency } = data;

    let order;
    let encoded;

    while (!order) {
      try {
        if (this.lastBlock > this.currentBlock) {
          if (currency) {
            encoded = contract.methods
              .createOrder(walletAddress, amount, ownerAddress, commission, currency)
              .encodeABI();
          } else {
            encoded = contract.methods.createOrder(walletAddress, amount, ownerAddress, commission).encodeABI();
          }

          const block = await this.web3Smart.eth.getBlock('latest');
          const gasLimit = _.round(block.gasLimit / block.transactions.length);
          const txCount = await this.web3Smart.eth.getTransactionCount(ownerAddress, 'latest');

          const tx = {
            gas: gasLimit || 500000,
            gasPrice: 15000000000,
            to: contracts[SmartEventContractType.SNAKE_BATTLE],
            data: encoded,
            nonce: txCount,
          };

          this.logger.log(tx);

          const signed = await this.web3Smart.eth.accounts.signTransaction(tx, ownerPrivateKey);
          order = await this.web3Smart.eth.sendSignedTransaction(signed.rawTransaction);
          this.currentBlock = order.blockNumber;
        }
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
          await this.reConnectWEb3Smart();
        }

        await new Promise((resolve) => setTimeout(resolve, 15 * 1000));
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
        const currentBlock = await this.web3Listen.eth.getBlockNumber();
        if (currentBlock - fromBlock > 3000) {
          toBlock = fromBlock + 2000;
        } else {
          toBlock = currentBlock - 1;
        }

        if (fromBlock !== toBlock && fromBlock < toBlock) {
          await Promise.all(
            _.map(_.keys(contracts), async (name) => {
              const contract = new this.web3Listen.eth.Contract(abis[name], contracts[name]);
              const smarts = await contract.getPastEvents('AllEvents', { fromBlock, toBlock });
              if (smarts?.length) {
                for (const smart of smarts) {
                  this.logger.log(smart);
                  if (_.includes(_.values(SmartEventType), smart.event)) {
                    this.client.emit(SmartStatsEventPattern.NEW, smart).toPromise();
                  }
                }
              }
            }),
          );

          await this.updateOne({}, { lastBlock: toBlock + 1 });
          this.lastBlock = toBlock + 1;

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
        // await this.reConnectWEb3Listen();
      }
      await new Promise((res) => setTimeout(res, 1000));
    }
  }

  private async initFromBlock() {
    let model = await this.repository.findOne({});
    if (!model) {
      const currentBlockNumber = await this.web3Listen.eth.getBlockNumber();
      model = await this.create({ lastBlock: currentBlockNumber });
    }

    this.lastBlock = model.lastBlock;

    return model.lastBlock;
  }

  private async connectWeb3Listen(): Promise<void> {
    const urls: string[] = _.take(this.configService.get('web3.urls'), 3);

    if (!urls?.length) {
      this.logger.error('Smart stats urls is empty.');
      // await this.shutdownService.shutdown();
    }

    this.web3Listen = new Web3(urls[this.listenRPCIndex]);
    this.logger.log(`Web3 listen connect to ${urls[this.listenRPCIndex]}, index => ${this.listenRPCIndex}`);
    await this.web3Listen.eth.net.isListening().catch(async () => await this.reConnectWEb3Listen());
  }

  private async reConnectWEb3Listen() {
    const urlsCount: number = _.take(this.configService.get('web3.urls'), 3).length;

    this.listenRPCIndex = this.listenRPCIndex >= urlsCount ? 0 : this.listenRPCIndex + 1;
    await this.connectWeb3Listen();
  }

  private async connectWeb3Smart(): Promise<void> {
    const urls: string[] = this.configService.get('web3.urls');

    if (!urls?.length) {
      this.logger.error('Smart stats urls is empty.');
      // await this.shutdownService.shutdown();
    }

    this.web3Smart = new Web3(urls[this.smartRPCIndex]);
    this.logger.log(`Web3 smart connect to ${urls[this.smartRPCIndex]}, index => ${this.smartRPCIndex}`);
    await this.web3Smart.eth.net.isListening().catch(async () => await this.reConnectWEb3Smart());
  }

  private async reConnectWEb3Smart() {
    const urlsCount: number = this.configService.get('web3.urls').length;

    this.smartRPCIndex = this.smartRPCIndex >= urlsCount ? 0 : this.smartRPCIndex + 1;
    await this.connectWeb3Smart();
  }
}
