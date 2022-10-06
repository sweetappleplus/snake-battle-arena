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
import { ConfigService } from '@nestjs/config';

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
    const urls: string[] = this.configService.get('web3.urls');

    if (!urls?.length) {
      // this.logger.error('Smart stats urls is empty.');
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
