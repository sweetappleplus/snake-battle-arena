export enum TransactionType {
  REPLENISH = 'replenish',
  WITHDRAW = 'withdraw',
  BET = 'bet',
  REWARD = 'reward',
  REFUND = 'refund',
}

export enum TransactionStatusType {
  AWAIT = 'await',
  INIT = 'init',
  CREATED = 'created',
  SUCCESS = 'success',
  AWAIT_EXPIRED = 'await_expired',
  EXPIRED = 'expired',
  CANCELED = 'canceled',
}
