import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import crypto from 'crypto';
import { Cron, CronExpression } from '@nestjs/schedule';
import moment from 'moment';
import { NONCE_TITLE } from '../nonce.constants';
import * as ethUtils from '@metamask/eth-sig-util';
import { SignTypedDataVersion } from '@metamask/eth-sig-util';
import { Lang } from 'lib/enums/common.enums';
import { INonceService } from './nonce.service.interface';
import { INonceCreate, INonceMessage, INonceValidate } from 'lib/interfaces/models/nonce.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { Nonce } from 'modules/nonce/service/nonce.entity';

@Injectable()
export class NonceService implements INonceService {
  constructor(
    @InjectRepository(Nonce) protected repository: Repository<Nonce>,
    private readonly configService: ConfigService,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async removeOld() {
    await this.repository.delete({ createDate: LessThan(moment().subtract(1, 'h').toDate()) });
  }

  async create({ walletAddress, lang }: INonceCreate) {
    const existsCount = await this.repository.count({ walletAddress });

    const maxNonceCount = this.configService.get('maxNonceCount');
    if (existsCount >= maxNonceCount) {
      throw new BadRequestException(`There can be a maximum of ${maxNonceCount} unconfirmed nonce creations per hour.`);
    }

    const result = await this.repository.save({ walletAddress, lang, value: this.generateValue() });
    return { ...result, message: this.makeMessage(result.value, lang) };
  }

  async validate({ value, signature, walletAddress }: INonceValidate) {
    const nonce = await this.repository.findOne({ walletAddress, value });
    if (!nonce) {
      throw new NotFoundException('Nonce is not found.');
    }

    const isValid = await this.validateValue({
      walletAddress,
      signature,
      value,
      lang: nonce.lang,
    });

    if (isValid) {
      await this.repository.remove(nonce);
    }
    return isValid;
  }

  private async validateValue(data: {
    walletAddress: string;
    signature: string;
    value: string;
    lang: Lang;
  }): Promise<boolean> {
    const address = ethUtils.recoverTypedSignature({
      version: SignTypedDataVersion.V4,
      signature: data.signature,
      data: {
        domain: {
          chainId: this.configService.get<number>('chainId'),
          name: this.configService.get<string>('nonceMessageName'),
          version: '1',
        },
        message: {
          title: NONCE_TITLE[data.lang],
          value: data.value,
        },
        primaryType: 'Auth',
        types: {
          EIP712Domain: [
            { name: 'name', type: 'string' },
            { name: 'version', type: 'string' },
            { name: 'chainId', type: 'uint256' },
          ],
          Auth: [
            { name: 'title', type: 'string' },
            { name: 'value', type: 'string' },
          ],
        },
      },
    });

    return address.toLowerCase() === data.walletAddress.toLowerCase();
  }

  private generateValue() {
    return crypto.randomBytes(32).toString('hex');
  }

  private makeMessage(nonce: string, lang: Lang): INonceMessage {
    return {
      title: NONCE_TITLE[lang],
      value: nonce,
    };
  }
}
