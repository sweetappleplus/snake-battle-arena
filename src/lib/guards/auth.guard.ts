import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { ClientProxy } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { TokenEntityType, TokenPattern } from '../enums/models/token.enums';
import { IEntityTokens } from '../interfaces/models/token.interface';
import { AccountPattern } from '../enums/models/account.enums';
import { IAccount } from '../interfaces/models/account.interface';
import { Reflector } from '@nestjs/core';

export const GUARD_SERVICE = 'GUARD_SERVICE';

@Injectable()
export class AuthGuard implements CanActivate {
  @Inject(GUARD_SERVICE)
  readonly client: ClientProxy;

  @Inject()
  readonly configService: ConfigService;

  @Inject()
  private readonly reflector: Reflector;

  async onApplicationBootstrap() {
    if (this.client) {
      await this.client.connect();
    }
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (context.getType() === 'rpc') {
      return true;
    }

    const httpContext = context.switchToHttp();
    const req = httpContext.getRequest<Request>();

    const role = this.reflector.get<TokenEntityType>('role', context.getHandler());

    if (!role) {
      return true;
    }

    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException();
    }

    let tokens: IEntityTokens;
    try {
      tokens = await this.client
        .send(TokenPattern.VERIFY, {
          token,
          userAgent: req.userAgent,
        })
        .toPromise();
    } catch (e) {
      throw new UnauthorizedException();
    }

    if (role !== tokens.entityType) {
      throw new UnauthorizedException('Wrong role.');
    }

    switch (tokens.entityType) {
      case TokenEntityType.ACCOUNT:
        const account: IAccount = await this.client
          .send(AccountPattern.FIND_ONE_OR_EXCEPTION, { query: { id: tokens.entity } })
          .toPromise();
        if (account.blocked) {
          throw new UnauthorizedException('Account is blocked.');
        }
        req.account = account;
        break;
    }

    return true;
  }
}
