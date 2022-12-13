import { IEntity } from '../entity.interface';

export interface ISmartEventBase {
  lastBlock: number;
}

export interface ISmart extends ISmartEventBase, IEntity {}
