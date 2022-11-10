import { IBattle, IBattleBase } from '../../../lib/interfaces/models/battle.interface';
import { ICountResult, IPaginateOptions, IPaginateResult } from '../../../lib/interfaces/paginate.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { Currency } from '../../../lib/enums/common.enums';

export interface IBattleService {
  find?(data: IBattleEntityQuery, options?: IPaginateOptions): Promise<IPaginateResult<IBattle>>;

  findCommission(data: IBattleFindCommission): Promise<number>;

  findOne(findData: IBattleEntityQuery): Promise<IBattle>;

  getById(find, account): Promise<any>;

  updateOne(findDate: IBattleEntityQuery, data: IBAttleUpdate): Promise<IBattle>;

  listBattles?(data: IBattleListEntityQuery, options?: IPaginateOptions): Promise<IPaginateResult<IBattle>>;

  manyBattles(data: IBattleListEntityQuery, options: IPaginateOptions, account: IAccount): Promise<any>;

  myBattles(data: IBattleListEntityQuery, account: IAccount): Promise<any>;

  count?(data: IBattleEntityQuery): Promise<ICountResult>;

  createAutoBattle(data: IAutoBattleCreate, account: IAccount): Promise<IBattle>;

  createBattleFromList(data: IBattleCreateFromList): Promise<IBattle>;
}

export interface IBattleEntityQuery extends Partial<IBattleBase> {
  id?: string;
  ids?: string[];
  lessAmount?: number;
  notCreator?: string;
}

export interface IBAttleUpdate extends Partial<Pick<IBattleBase, 'open' | 'party' | 'winner' | 'players'>> {}

export interface IBattleListEntityQuery {
  amount?: number;
  open?: boolean;
  currency?: Currency;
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
