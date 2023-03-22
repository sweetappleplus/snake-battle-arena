export enum TransactionPattern {
  CREATE = 'transaction.create',
  FIND_ONE = 'transaction.find.one',
  FIND_MANY = 'transaction.find.many',
  UPDATE_ONE = 'transaction.update.one',
}

export enum TransactionEventPattern {
  DEPOSIT = 'transaction.deposit',
  INIT_ORDER = 'transaction.init.order',
  CREATE_ORDER = 'transaction.create.order',
  WITHDRAWAL = 'transaction.withdrawal',
  EXPIRED = 'transaction.expired',
}
