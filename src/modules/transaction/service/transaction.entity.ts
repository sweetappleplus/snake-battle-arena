import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';
import _ from 'lodash';
import { Currency } from '../../../lib/enums/common.enums';

@Entity()
export class Transaction extends BaseEntity implements ITransaction {
  @Column({ nullable: true, unique: true })
  operation?: string;

  @ManyToOne('Account')
  account: string & IAccount;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.round(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  amount: number;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.round(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  commission?: number;

  @Column({ nullable: false, enum: _.values(Currency), enumName: 'Currency' })
  currency: Currency;

  @Column({ nullable: false, enum: _.values(TransactionType), enumName: 'TransactionType' })
  type: TransactionType;

  @Column({ nullable: true, enum: _.values(TransactionStatusType), enumName: 'TransactionStatusType' })
  status?: TransactionStatusType;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.round(value * 1e18),
    },
    type: 'decimal',
    precision: 18,
    scale: 9,
    default: 0,
  })
  snk: number;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.round(value * 1e18),
    },
    type: 'decimal',
    precision: 10,
    scale: 5,
    default: 0,
  })
  bnb: number;

  @Column({
    transformer: {
      to: (value: bigint) => {
        return value ? Number(value) / 1e18 : 0;
      },
      from: (value) => _.round(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  busd: number;
}
