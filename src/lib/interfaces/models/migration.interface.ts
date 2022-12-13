import { MigrationStatus } from '../../enums/migration.enums';
import { IEntity } from '../entity.interface';

export interface IMigrationBase {
  name: string;
  status: MigrationStatus;
  errorMessage?: string;
}

export interface IMigration extends IEntity, IMigrationBase {}
