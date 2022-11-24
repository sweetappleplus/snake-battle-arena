import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import { IScoreStats } from '../../../lib/interfaces/models/score-stats.interface';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';
import { IAccount } from '../../../lib/interfaces/models/account.interface';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';

@Entity()
export class ScoreStats extends BaseEntity implements IScoreStats {
  @ManyToOne('Battle')
  battle: string | IBattle;

  @ManyToOne('BattleGame')
  battleGame: string | IBattleGame;

  @ManyToOne('Account')
  account: string | IAccount;

  @Column({ nullable: false })
  score: number;

  @Column({ type: 'timestamptz', nullable: false })
  start_time: Date;
}
