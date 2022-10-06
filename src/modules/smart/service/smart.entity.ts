import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '../../../lib/services/base/base.entity';
import { ISmart } from '../../../lib/interfaces/models/smart.interface';

@Entity()
export class Smart extends BaseEntity implements ISmart {
  @Index()
  @Column({ nullable: false })
  lastBlock: number;
}
