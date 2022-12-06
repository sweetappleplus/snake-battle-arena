import { IPaginateOptions, IPaginateResult } from '../../../lib/interfaces/paginate.interface';
import { IBattleGame, IBattleGameBase } from '../../../lib/interfaces/models/battleGame.interface';
import { IIdField } from '../../../lib/interfaces/id-field.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { IBaseServiceOptions } from '../../../lib/services/base/base.service.interface';

export interface IBattleGameService {
  find?(data: IBattleGameEntityQuery, options?: IPaginateOptions): Promise<IPaginateResult<IBattleGame>>;

  findMany(data: IBattleGameEntityQuery): Promise<IBattleGame[]>;

  findOne?(findData: IBattleGameEntityQuery, options?: IBaseServiceOptions): Promise<IBattleGame>;

  findByBattle(data: IBattleGameByBattleQuery);

  updateOne(findData: IBattleGameEntityQuery, data: IBattleGameUpdate): Promise<IBattleGame>;

  create(data: IBattleGameCreate): Promise<IBattleGame>;

  start(data: IBattleGameStart): Promise<IBattleGame>;

  score(data: IBattleGameScore): Promise<IBattleGame>;

  finish(data: IBattleGameFinish, account: IAccount): Promise<IBattleGame>;
}

export interface IBattleGameEntityQuery extends Partial<Omit<IBattleGameBase, 'battle' | 'account'>> {
  id?: string;
  ids?: string[];
  battles?: string[];
  battle?: string;
  account?: string;
}

export interface IBattleGameByBattleQuery extends Pick<IBattleGameBase, 'battle'> {}

export interface IBattleGameUpdate extends Partial<Omit<IBattleGameBase, 'battle' | 'account' | 'rating'>> {}

export interface IBattleGameCreate extends Omit<IBattleGameBase, 'start_time' | 'battle' | 'account'> {
  battle: string;
  account: string;
}

export interface IBattleGameStart extends IIdField {
  account: string;
}

export interface IBattleGameScore extends IIdField {
  account: string;
}

export interface IBattleGameFinish extends IIdField {
  score: string;
}

export interface ICheckWinner {
  battleId?: string;
  account: IAccount;
  rejection?: number;
}
