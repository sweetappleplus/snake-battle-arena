import { BaseMigration } from '../lib/modules/migration/migration.module';
import { Type } from '@nestjs/common';

export const migrations: Type<BaseMigration>[] = [];
