import { IEntity } from '../entity.interface';

export interface ISmartBase {
  lastBlock: number;
}

export interface ISmart extends ISmartBase, IEntity {}
