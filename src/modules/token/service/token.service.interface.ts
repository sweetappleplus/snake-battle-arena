import { IEntityTokens, ITokenBase, ITokenRefresh, ITokenVerify } from 'lib/interfaces/models/token.interface';
import { IIdFieldQuery } from 'lib/interfaces/id-field.query.interface';
import { IIdsFieldQuery } from 'lib/interfaces/ids-field.query.interface';
import { TokenEntityType } from 'lib/enums/models/token.enums';

export interface ITokenService {
  createEntityTokens(data: ITokenCreate): Promise<IEntityTokens>;

  verify(data: ITokenVerify): Promise<IEntityTokens>;

  refresh(data: ITokenRefresh): Promise<IEntityTokens>;

  delete(data: ITokenQuery): Promise<void>;
}

export interface ITokenCreate extends Omit<ITokenBase, 'hash' | 'expires'> {}

export interface ITokenQuery extends IIdFieldQuery, IIdsFieldQuery {
  entity?: string;
  entityType?: TokenEntityType;
  hash?: string;
  userAgent?: string;
  ip?: string;
  expiresAfter?: Date;
}
