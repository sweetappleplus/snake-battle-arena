import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from 'lib/services/base/base.entity';
import { IToken } from '../../../lib/interfaces/models/token.interface';
import { TokenEntityType } from '../../../lib/enums/models/token.enums';
import _ from 'lodash';

@Entity()
export class Token extends BaseEntity implements IToken {
  @Column({ nullable: false, enum: _.values(TokenEntityType), enumName: 'TokenEntityType' })
  entityType: TokenEntityType;

  @Index()
  @Column({ nullable: false, type: 'uuid' })
  entity: string;

  @Index()
  @Column({ unique: true, nullable: false })
  hash: string;

  @Index()
  @Column()
  userAgent: string;

  @Index()
  @Column()
  ip: string;

  @Column({ nullable: false })
  expires: Date;
}
