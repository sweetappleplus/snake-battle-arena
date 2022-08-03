import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import _ from 'lodash';
import { INonce } from '../../../lib/interfaces/models/nonce.interface';
import { Lang } from '../../../lib/enums/common.enums';

@Entity()
export class Nonce extends BaseEntity implements INonce {
  @Index()
  @Column({ nullable: false })
  walletAddress: string;

  @Index()
  @Column({ nullable: false })
  value: string;

  @Column({ default: Lang.RU, enumName: 'Lang', enum: _.values(Lang), nullable: false })
  lang: Lang;
}
