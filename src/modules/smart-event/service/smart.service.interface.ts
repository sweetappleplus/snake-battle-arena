import { ISmartEventBase } from 'lib/interfaces/models/smart-event.interface';
import { IBaseServiceOptions } from '../../../lib/services/base/base.service.interface';

export interface ISmartEventService {
  findOne(findData: ISmartEventQuery, options?: IBaseServiceOptions): Promise<ISmartEventBase | undefined>;

  create(data: ISmartEventCreate): Promise<ISmartEventBase>;
}

export interface ISmartEventQuery extends Partial<ISmartEventBase> {}

export interface ISmartEventCreate extends ISmartEventBase {}
