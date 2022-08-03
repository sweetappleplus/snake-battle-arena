import { ITokenField } from '../token-field.interface';
import { TokenEntityType } from '../../enums/models/token.enums';
import { IEntity } from '../entity.interface';

export interface ITokenBase {
  entityType: TokenEntityType;
  entity: string;
  userAgent: string;
  ip: string;
  hash: string;
  expires: Date;
}

export interface IToken extends IEntity, ITokenBase {}

export interface ITokenVerify extends ITokenField, Pick<ITokenBase, 'userAgent'> {}

export interface ITokenRefresh extends ITokenField, Pick<ITokenBase, 'userAgent' | 'ip'> {}

export interface IEntityTokens {
  entityType: TokenEntityType;
  entity: string;
  accessToken: string;
  refreshToken?: string;
}
