import { Column, Entity, Index } from 'typeorm';
import { IAccount } from 'lib/interfaces/models/account.interface';
import { BaseEntity } from 'lib/services/base/base.entity';
import _ from 'lodash';
import { Lang } from '../../../lib/enums/common.enums';
import { TokenEntityType } from '../../../lib/enums/models/token.enums';

@Entity()
export class Account extends BaseEntity implements IAccount {
  @Column({ type: 'uuid', nullable: true, unique: true })
  avatarId?: string;

  @Index()
  @Column({
    unique: true,
    nullable: false,
    transformer: {
      to: (value) => (_.isString(value) ? _.chain(value).trim().toLower().value() : value),
      from: (value) => value,
    },
  })
  nickname: string;

  @Index()
  @Column({ default: 2000, nullable: false })
  rating: number;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.ceil(value * 1e18),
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
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 18,
    scale: 9,
    default: 0,
  })
  esnk: number;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 10,
    scale: 5,
    default: 0,
  })
  bnb: number;

  @Column({
    transformer: {
      to: (value: bigint) => (value ? Number(value) / 1e18 : 0),
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 10,
    scale: 5,
    default: 0,
  })
  ebnb: number;

  @Column({
    transformer: {
      to: (value: bigint) => {
        return value ? Number(value) / 1e18 : 0;
      },
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  busd: number;

  @Column({
    transformer: {
      to: (value: bigint) => {
        return value ? Number(value) / 1e18 : 0;
      },
      from: (value) => _.ceil(value * 1e18),
    },
    type: 'decimal',
    precision: 12,
    scale: 5,
    default: 0,
  })
  ebusd: number;

  @Column({ default: 0, nullable: false })
  tickets: number;

  @Column({ default: 0, nullable: false })
  wins: number;

  @Column({ default: 0, nullable: false })
  loses: number;

  @Column({ default: 0, nullable: false })
  draws: number;

  @Column({ default: 0, nullable: false })
  games: number;

  @Column({ default: 0, nullable: false })
  listGame: number;

  @Column({ default: 0, nullable: false })
  firstGame: number;

  @Column({ default: false, nullable: false })
  withdrawBlocked: boolean;

  @Column({ default: false, nullable: false })
  inGame: boolean;

  @Column({ default: false, nullable: false })
  blocked: boolean;

  @Index()
  @Column({ unique: true, nullable: false })
  walletAddress: string;

  @Column({ default: Lang.EN, nullable: false, enum: _.values(Lang), enumName: 'Lang' })
  lang: Lang;

  @Column({ default: TokenEntityType.ACCOUNT, nullable: false, enum: _.values(TokenEntityType), enumName: 'Role' })
  role: TokenEntityType;
}
