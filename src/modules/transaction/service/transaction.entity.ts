import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import { ITransaction } from '../../../lib/interfaces/models/transaction.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { TransactionType } from '../../../lib/enums/transaction.enums';
import _ from 'lodash';
import { Currency } from '../../../lib/enums/common.enums';

@Entity()
export class Transaction extends BaseEntity implements ITransaction {
  @Column({ nullable: true, unique: true })
  operation?: string;

  @ManyToOne('Account')
  account: string | IAccount;

  @Column({
    transformer: {
      to: (value: any) => {
        return typeof value === 'bigint' ? value.toString() : value;
      },
      from: (value) => {
        return value;
      },
    },
    type: 'varchar',
    default: 0,
    nullable: false,
  })
  amount: bigint;

  @Column({ nullable: true })
  commission?: number;

  @Column({ nullable: false, enum: _.values(Currency), enumName: 'Currency' })
  currency: Currency;

  @Column({ nullable: false, enum: _.values(TransactionType), enumName: 'TransactionType' })
  type: TransactionType;
}
