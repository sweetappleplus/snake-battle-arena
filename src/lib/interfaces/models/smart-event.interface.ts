import { IEntity } from '../entity.interface';
import { SmartEventType } from '../../enums/models/smart-event.enums';

export interface ISmartEventBase {
  externalId: string;
  transactionHash: string;
  blockNumber: number;
  event: SmartEventType;

  recipient?: string; // createorder, expired, Withdrawal
  amountRecipient?: number; // createorder, Withdrawal
  amountCommision?: number; // createorder, Withdrawal
  currency?: string; // createorder, deposit, Withdrawal
  sender?: string; //deposit
  amount?: number; //deposi
  isExpired?: boolean; // expired
}

export interface ISmartEvent extends ISmartEventBase, IEntity {}
