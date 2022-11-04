export enum AccountPattern {
  UPDATE_ONE = 'auth.account.update.one',
  FIND_ONE = 'auth.account.find.one',
  FIND_ONE_OR_EXCEPTION = 'auth.find.one.or.exception',
  FIND_WITH_PAGINATE = 'auth.account.find.with.paginate',
}

export enum AccountEventPattern {
  DEPOSIT = 'account.deposit',
}
