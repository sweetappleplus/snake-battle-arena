export enum TransactionPattern {
  CREATE = 'transaction.create',
  FIND_ONE = 'transaction.find.one',
}

export enum TransactionEventPattern {
  DEPOSIT = 'transaction.deposit',
  INIT_ORDER = 'transaction.init.order',
  CREATE_ORDER = 'transaction.create.order',
  WITHDRAWAL = 'transaction.withdrawal',
}
