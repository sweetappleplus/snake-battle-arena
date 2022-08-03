import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../services/base/base.entity';
import { MigrationStatus } from '../../enums/migration.enums';
import { IMigration } from '../../interfaces/models/migration.interface';

@Entity()
export class Migration extends BaseEntity implements IMigration {
  @Column({ unique: true, nullable: false })
  name: string;

  @Column({ nullable: false })
  status: MigrationStatus;

  @Column({ nullable: true })
  errorMessage?: string;
}
