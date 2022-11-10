import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import _ from 'lodash';
import { Currency } from '../../../lib/enums/common.enums';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';

@Entity()
export class Battle extends BaseEntity implements IBattle {
  @ManyToOne('Account')
  creator: string | IAccount;

  @Column({
    transformer: {
      to: (value: any) => {
        if (value) {
          if (_.isObject(value)) {
            return value;
          }
          return Number(value) / 1e18;
        }

        return 0;
      },
      from: (value) => value * 1e18,
    },
    type: 'decimal',
    precision: 10,
    scale: 5,
    default: 0,
  })
  amount: number;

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

  @Column({ nullable: true })
  commission?: boolean;

  @OneToMany('BattleGame', 'battle')
  battleGames?: IBattleGame[];
}
