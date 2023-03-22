import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '../../../lib/services/base/base.entity';
import _ from 'lodash';
import { SmartEventType } from '../../../lib/enums/models/smart-event.enums';
import { ISmartEvent } from '../../../lib/interfaces/models/smart-event.interface';

@Entity()
export class SmartEvent extends BaseEntity implements ISmartEvent {
  @Index()
  @Column({ nullable: false })
  externalId: string;

  @Index()
  @Column({ nullable: false })
  transactionHash: string;

  @Column({ nullable: false })
  blockNumber: number;

  @Column({ nullable: false, enum: _.values(SmartEventType), enumName: 'SmartEventType' })
  event: SmartEventType;

  @Column({ nullable: true })
  currency?: string;

  @Column({ nullable: true })
  recipient?: string;

  @Column({ nullable: true })
  sender?: string;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  amountRecipient?: number;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  amountCommision?: number;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  amount?: number;

  @Column({ nullable: true })
  isExpired?: boolean;
}
