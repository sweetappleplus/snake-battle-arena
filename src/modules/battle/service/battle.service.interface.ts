import {
  IBattle,
  IBattleBase,
  IBattleInfoSite,
  IBattleOwnerSite,
  IBattleSite,
} from '../../../lib/interfaces/models/battle.interface';
import { ICountResult, IPaginateOptions, IPaginateResult } from '../../../lib/interfaces/paginate.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { Currency } from '../../../lib/enums/common.enums';
import { IBaseServiceOptions } from '../../../lib/services/base/base.service.interface';

export interface IBattleService {
  find?(data: IBattleEntityQuery, options?: IPaginateOptions): Promise<IPaginateResult<IBattle>>;

  findCommission(data: IBattleFindCommission): Promise<number>;

  findOne(findData: IBattleEntityQuery, options?: IBaseServiceOptions): Promise<IBattle>;

  getById(find, account): Promise<IBattleInfoSite>;

  updateOne(findDate: IBattleEntityQuery, data: IBAttleUpdate): Promise<IBattle>;

  ownerBattles(
    data: IBattleListEntityQuery,
    options: IPaginateOptions,
    account: IAccount,
  ): Promise<IPaginateResult<IBattleOwnerSite>>;

  listBattles(
    data: IBattleListEntityQuery,
    options: IPaginateOptions,
    account: IAccount,
  ): Promise<IPaginateResult<IBattleSite>>;

  count?(data: IBattleEntityQuery): Promise<ICountResult>;

  createAutoBattle(data: IAutoBattleCreate, account: IAccount): Promise<IBattleInfoSite>;

  createBattleFromList(data: IBattleCreateFromList): Promise<IBattleInfoSite>;
}

export interface IBattleEntityQuery extends Partial<IBattleBase> {
  id?: string;
  ids?: string[];
}

export interface IBAttleUpdate extends Partial<Pick<IBattleBase, 'open' | 'party' | 'players'>> {
  winner: string;
}

export interface IBattleListEntityQuery {
  amount?: number;
  amounts?: number[];
  currency?: Currency;
  currencies?: Currency[];
  leave?: boolean;
  id?: string;
  ids?: string[];
}

export interface IBattleSqlQuery {
  id?: string;
  amount?: number;
  amounts?: number[];
  currency?: Currency;
  currencies?: Currency[];
  open?: boolean;
  account?: string;
  notCreator?: string;
  leave?: boolean;
}

export interface IAutoBattleCreate extends Pick<IBattleBase, 'currency'> {
  amount: number;
}

export interface IBattleCreateFromList {
  id: string;
  account: IAccount;
}

export interface IBattleFindCommission {
  account: string;
  currency: Currency;
}
