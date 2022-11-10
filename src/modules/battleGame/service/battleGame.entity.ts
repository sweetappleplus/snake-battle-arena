import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';

@Entity()
export class BattleGame extends BaseEntity implements IBattleGame {
  @ManyToOne('Battle', 'battleGames', { primary: true })
  battle: string | IBattle;

  @ManyToOne('Account')
  account: string | IAccount;

  @Column({ nullable: false })
  score: number;

  @Column({ nullable: false })
  winner: boolean;

  @Column({ nullable: false })
  finish: boolean;

  @Column({ nullable: false })
  start: boolean;

  @Column({ nullable: false })
  leave: boolean;

  @Column({ nullable: true })
  rejection: number;

  @Column({ nullable: false })
  received_score: number;

  @Column({ nullable: false })
  duration: number;

  @Column({ type: 'timestamptz', nullable: true })
  start_time?: Date;

  @Column({ nullable: false })
  rating: number;
}
