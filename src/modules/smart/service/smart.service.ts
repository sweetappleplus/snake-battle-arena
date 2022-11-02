import { Inject, Injectable, Logger } from '@nestjs/common';
import Web3 from 'web3';
import { BaseService } from '../../../lib/services/base/base.service';
import { ISmart } from '../../../lib/interfaces/models/smart.interface';
import { Smart } from './smart.entity';
import { ISmartServiceInterface } from './smart.service.interface';
import { SMART_CLIENT } from '../smart.constants';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import _ from 'lodash';
import { ConfigService } from '@nestjs/config';
import stringify from 'json-stringify-pretty-compact';
import { SmartEventType } from '../../../lib/enums/models/smart-event.enums';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';

@Injectable()
export class SmartService extends BaseService<ISmart, Smart> implements ISmartServiceInterface {
  private readonly logger: Logger = new Logger();
  private web3: Web3;

  constructor(
    private readonly configService: ConfigService,
    @Inject(SMART_CLIENT) protected client: ClientProxy,
    @InjectRepository(Smart) protected repository: Repository<Smart>,
  ) {
    super();
  }

  async onApplicationBootstrap(): Promise<void> {
    this.listenEvents();
    await super.onApplicationBootstrap();
  }

  private async listenEvents() {
    const contracts = this.configService.get('web3.contracts');
    const abis = this.configService.get('web3.ABIs');

    await this.connectWeb3();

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

        if (fromBlock !== toBlock && fromBlock < toBlock) {
          await Promise.all(
            _.map(_.keys(contracts), async (name) => {
              const contract = new this.web3.eth.Contract(abis[name], contracts[name]);
              const smarts = await contract.getPastEvents('AllEvents', { fromBlock, toBlock });
              if (smarts?.length) {
                for (const smart of smarts) {
                  if (_.includes(_.values(SmartEventType), smart.event)) {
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
        await this.connectWeb3();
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

  private async connectWeb3(): Promise<Web3> {
    const urls: string[] = this.configService.get('web3.urls');

    if (!urls?.length) {
      this.logger.error('Smart stats urls is empty.');
      // await this.shutdownService.shutdown();
    }

    while (true) {
      for (const url of urls) {
        this.web3 = new Web3(url);
        if (await this.web3.eth.net.isListening().catch(() => false)) {
          return;
        }
      }

      this.logger.error('All Web3 urls connections failed.');

      await new Promise((res) => setTimeout(res, 5000));
    }
  }
}
