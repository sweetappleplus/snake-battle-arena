export interface ISmartService {
  withdraw(data: ISmartWithdraw): Promise<any>;
}

export interface ISmartWithdraw {
  recipient: string;
  amountRecipient: number;
  recipientCommision?: string;
  amountCommision?: number;
  currency: string;
}
