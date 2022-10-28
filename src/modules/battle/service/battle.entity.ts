import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import _ from 'lodash';
import { Currency } from '../../../lib/enums/common.enums';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';

@Entity()
export class Battle extends BaseEntity implements IBattle {
  @ManyToOne('Account')
  creator: string | IAccount;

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

  @Column({ nullable: false, enum: _.values(Currency), enumName: 'Currency' })
  currency: Currency;

  @Column({ nullable: false })
  open: boolean;

  @Column({ nullable: false })
  party: number;

  @ManyToOne('Account')
  winner: string | IAccount;

  @Column({ nullable: false })
  players: number;

  @Column({ nullable: true })
  password?: string;
}
