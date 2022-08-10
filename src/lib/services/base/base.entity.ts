import { IEntity } from '../../interfaces/entity.interface';
import { PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export class BaseEntity implements IEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @UpdateDateColumn({ type: 'timestamptz' })
  createDate: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updateDate: Date;
}
