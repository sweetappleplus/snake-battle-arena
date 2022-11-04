export interface ISmartService {
  withdraw(data: ISmartWithdraw): Promise<any>;
}

export interface ISmartWithdraw {
  walletAddress: string;
  amount: number;
  commission?: number;
  currency: string;
}
