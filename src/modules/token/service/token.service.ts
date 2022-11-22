import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import crypto from 'crypto';
import { ITokenCreate, ITokenQuery, ITokenService } from './token.service.interface';
import { IEntityTokens, IToken, ITokenRefresh, ITokenVerify } from 'lib/interfaces/models/token.interface';
import moment from 'moment';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, In, LessThan, MoreThan, Repository } from 'typeorm';
import { Token } from 'modules/token/service/token.entity';
import { BaseService } from 'lib/services/base/base.service';

@Injectable()
export class TokenService extends BaseService<IToken, Token> implements ITokenService {
  constructor(
    @InjectRepository(Token) protected repository: Repository<Token>,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {
    super();
  }

  @Cron(CronExpression.EVERY_DAY_AT_3AM)
  async deleteObsolete() {
    await this.repository.delete({ expires: LessThan(new Date()) });
  }

  async createEntityTokens(data: ITokenCreate): Promise<IEntityTokens> {
    const token = await super.create({
      entityType: data.entityType,
      entity: data.entity,
      userAgent: data.userAgent,
      ip: data.ip,
      hash: crypto.randomBytes(64).toString('hex'),
      expires: moment().add(this.configService.get('tokens.refresh.expiresIn'), 'day').toDate(),
    });

    const payload = { id: data.entity, type: data.entityType };
    return {
      entityType: data.entityType,
      entity: data.entity,
      accessToken: this.jwtService.sign(payload, this.configService.get('tokens.access')),
      refreshToken: token.hash,
    };
  }

  async findOneOrException(dto: Partial<IToken>): Promise<IToken> {
    return super.findOneOrException({ ...dto, expiresBefore: new Date() });
  }

  async refresh(data: ITokenRefresh): Promise<IEntityTokens> {
    const token = await this.findOneOrException({
      userAgent: data.userAgent,
      hash: data.token,
    });

    await super.deleteOne({ id: token.id });

    return this.createEntityTokens({
      entity: token.entity,
      userAgent: data.userAgent,
      ip: data.ip,
      entityType: token.entityType,
    });
  }

  async verify(data: ITokenVerify): Promise<IEntityTokens> {
    let payload = this.jwtService.verify(data.token);

    if (!payload || !payload.id) {
      throw new BadRequestException('Payload is null');
    }

    const existRefreshToken = await this.findOneOrException({ entity: payload.id, userAgent: data.userAgent });

    if (!existRefreshToken) {
      throw new NotFoundException('Not found refresh token');
    }

    return {
      entityType: payload.type,
      entity: payload.id,
      accessToken: data.token,
    };
  }

  async delete(dto: ITokenQuery): Promise<void> {
    const query = await this.makeQuery(dto);
    await this.repository.delete(query);
  }

  protected async makeQuery(findData: ITokenQuery) {
    const query: FindOptionsWhere<Token> = {};

    if (findData.id) {
      query.id = findData.id;
    }

    if (findData.ids) {
      query.id = In(findData.ids);
    }

    if (findData.entity) {
      query.entity = findData.entity;
    }

    if (findData.entityType) {
      query.entityType = findData.entityType;
    }

    if (findData.userAgent) {
      query.userAgent = findData.userAgent;
    }

    if (findData.hash) {
      query.hash = findData.hash;
    }

    if (findData.expiresAfter) {
      query.expires = MoreThan(findData.expiresAfter);
    }

    return query;
  }
}
