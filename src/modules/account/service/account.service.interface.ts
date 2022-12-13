import { IAccount, IAccountBase } from 'lib/interfaces/models/account.interface';
import { IPaginateOptions, IPaginateResult } from 'lib/interfaces/paginate.interface';
import { INonceCreate, INonceValidate, INonceWithMessage } from 'lib/interfaces/models/nonce.interface';
import { ITokenBase, ITokenRefresh } from 'lib/interfaces/models/token.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';

export interface IAccountService {
  create(data: IAccountCreate): Promise<IAccount>;

  updateOne(findData: IAccountEntityQuery, data: IAccountUpdate): Promise<IAccount>;

  findOne(findData: IAccountEntityQuery): Promise<IAccount | undefined>;

  findOneOrException(findData: IAccountEntityQuery): Promise<IAccount>;

  find?(data: IAccountEntityQuery, options?: IPaginateOptions): Promise<IPaginateResult<IAccount>>;

  deleteOne(data: IAccountEntityQuery): Promise<void>;

  createNonce(data: IAccountLogin): Promise<INonceWithMessage>;

  login(data: IAccountLoginConfirm): Promise<IAccountEntityTokens>;

  logout(data: IAccountLogout): Promise<void>;

  refresh(data: ITokenRefresh): Promise<IAccountEntityTokens>;

  depositBalance(data: ISmartEvent): Promise<IAccount>;

  withdrawBalance(account: IAccount): Promise<any>;
}

export interface IAccountCreate extends Pick<IAccountBase, 'walletAddress' | 'nickname' | 'lang'> {}

export interface IAccountUpdate extends Partial<Omit<IAccountBase, 'walletAddress' | 'nickname'>> {}

export interface IAccountEntityQuery extends Partial<IAccountBase> {
  id?: string;
  ids?: string[];
}

export interface IAccountLogin extends INonceCreate {}

export interface IAccountLoginConfirm extends Omit<INonceValidate, 'lang'>, Pick<ITokenBase, 'ip' | 'userAgent'> {}

export interface IAccountLogout extends Pick<ITokenBase, 'userAgent'> {
  account: IAccount;
}

export interface IAccountEntityTokens {
  account: IAccount;
  accessToken: string;
  refreshToken?: string;
}
