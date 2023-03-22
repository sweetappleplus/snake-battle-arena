export enum SmartEventType {
  DEPOSIT_BALANCE = 'DepositBalance',
  CREATE_ORDER = 'CreateOrder',
  WITHDRAWAL = 'Withdrawal',
  EXPIRED_ORDER = 'ExpiredOrder',
}

export enum SmartEventPattern {
  CREATE = 'smart.event.create',
  FIND_ONE = 'smart.event.find.one',
}
