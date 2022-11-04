import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import * as _ from 'lodash';
import {
  IAccountCreate,
  IAccountEntityQuery,
  IAccountEntityTokens,
  IAccountLogin,
  IAccountLoginConfirm,
  IAccountLogout,
  IAccountService,
  IAccountUpdate,
} from './account.service.interface';
import { IAccount } from 'lib/interfaces/models/account.interface';
import { ACCOUNT_CLIENT } from '../account.constants';
import { ClientProxy } from '@nestjs/microservices';
import { TokenEntityType, TokenPattern } from 'lib/enums/models/token.enums';
import { IEntityTokens, ITokenRefresh } from 'lib/interfaces/models/token.interface';
import { INonceWithMessage } from 'lib/interfaces/models/nonce.interface';
import { NoncePattern } from 'lib/enums/models/nonce.enums';
import { Account } from 'modules/account/service/account.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { FindConditions } from 'typeorm/find-options/FindConditions';
import { BaseService } from 'lib/services/base/base.service';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { getTokenFromContract } from '../../../lib/utils/helpers/smart.helper';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';

@Injectable()
export class AccountService extends BaseService<IAccount, Account> implements IAccountService {
  constructor(
    @Inject(ACCOUNT_CLIENT) protected client: ClientProxy,
    @InjectRepository(Account) protected repository: Repository<Account>,
  ) {
    super();
  }

  async create(data: IAccountCreate) {
    const existsAddress = (await this.repository.count({ walletAddress: data.walletAddress })) !== 0;
    if (existsAddress) {
      throw new BadRequestException(`Account with walletAddress ${data.walletAddress} already exists.`);
    }

    const existsNickname = (await this.repository.count({ nickname: data.nickname })) !== 0;
    if (existsNickname) {
      throw new BadRequestException(`Account with login ${data.nickname} already exists.`);
    }

    return super.create(data);
  }

  async createNonce({ walletAddress, lang }: IAccountLogin): Promise<INonceWithMessage> {
    const account = await this.findOneOrException({ walletAddress });
    if (account.blocked) {
      throw new BadRequestException('Account is blocked');
    }

    return this.client.send(NoncePattern.CREATE, { walletAddress, lang }).toPromise();
  }

  async login(data: IAccountLoginConfirm): Promise<IAccountEntityTokens> {
    const isValid: boolean = await this.client
      .send(NoncePattern.VALIDATE, {
        signature: data.signature,
        value: data.value,
        walletAddress: data.walletAddress,
      })
      .toPromise();

    if (!isValid) {
      throw new BadRequestException('Signature is not valid.');
    }

    let account = await this.findOneOrException({ walletAddress: data.walletAddress });

    if (account.blocked) {
      throw new BadRequestException('Account is blocked');
    }

    const tokens: IEntityTokens = await this.client
      .send(TokenPattern.CREATE, {
        entity: account.id,
        entityType: TokenEntityType.ACCOUNT,
        ip: data.ip,
        userAgent: data.userAgent,
      })
      .toPromise();

    return {
      account,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  async refresh(data: ITokenRefresh): Promise<IAccountEntityTokens> {
    const tokens: IEntityTokens = await this.client.send(TokenPattern.REFRESH, data).toPromise();

    const account = await this.findOneOrException({ id: tokens.entity });
    if (account.blocked) {
      throw new BadRequestException('Account is blocked');
    }

    return {
      account,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  async logout({ account, userAgent }: IAccountLogout): Promise<void> {
    await this.client
      .send(TokenPattern.DELETE, {
        entity: account.id,
        userAgent,
        entityType: TokenEntityType.ACCOUNT,
      })
      .toPromise();
  }

  async updateOne(findData: IAccountEntityQuery, data: IAccountUpdate): Promise<IAccount> {
    return super.updateOne(findData, data);
  }

  async depositBalance(data: ISmartEvent) {
    let account: IAccount = await this.repository.findOne({ walletAddress: data.returnValues.sender });
    const currency = getTokenFromContract(data.returnValues.currency);

    if (account) {
      return super.updateOne(
        {
          walletAddress: data.returnValues.sender,
        },
        {
          [currency]: BigInt(account[currency]) + BigInt(data.returnValues.amount),
        },
      );
    } else {
      const count = await this.repository.count();
      return super.create({
        walletAddress: data.returnValues.sender,
        nickname: `user-${count + 1}`,
        [currency]: BigInt(data.returnValues.amount),
      });
    }
  }

  async withdrawBalance(account: IAccount) {
    await this.client
      .send(SmartStatsEventPattern.WITHDRAW_BALANCE, {
        recipient: account.walletAddress,
        amountRecipient: '100000000000000000000',
        // amountRecipient: 4,
        recipientCommision: '0x4A8D14fDda66D0aAB32cFe25f29e00a97Ab89b94',
        // amountCommision: Number(20000000000000000 * 0.2),
        amountCommision: '0',
        currency: '0x53a38d12b84a7413eda4b1206a7a28b59aed9850',
      })
      .toPromise();

    // console.log('res 123', res);
  }

  protected async makeQuery(findData: IAccountEntityQuery) {
    const query: FindConditions<Account> = {};

    if (findData.id) {
      query.id = findData.id;
    }

    if (findData.ids) {
      query.id = In(findData.ids);
    }

    if (findData.walletAddress) {
      query.walletAddress = findData.walletAddress;
    }

    if (findData.lang) {
      query.lang = findData.lang;
    }

    if (findData.avatarId) {
      query.avatarId = findData.avatarId;
    }

    if (_.isBoolean(findData.blocked)) {
      query.blocked = findData.blocked;
    }

    return query;
  }
}
