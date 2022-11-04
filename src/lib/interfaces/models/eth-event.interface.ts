import { SmartEventType } from '../../enums/models/smart-event.enums';

export interface ISmartEventRaw {
  data: string;
  topics: any[];
}

export interface ISmartEvent {
  id: string;
  address: string;
  logIndex: number;
  removed: boolean;
  transactionHash: string;
  transactionIndex: number;
  blockHash: string;
  blockNumber: number;
  event: SmartEventType;
  signature: string;
  raw: ISmartEventRaw;
  returnValues: any;
}
