export interface ISmartService {
  createOrder(data: ISmartWithdraw): Promise<any>;
}

export interface ISmartWithdraw {
  walletAddress: string;
  amount: string;
  commission?: string;
  currency: string;
  transactionHash?: string;
  transaction?: string;
}
