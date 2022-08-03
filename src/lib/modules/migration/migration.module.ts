import { DynamicModule, Module, Type } from '@nestjs/common';
import { MIGRATIONS, MigrationService } from './migration.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Migration } from './migration.entity';
import { MIGRATION_CLIENT } from './migration.constants';
import { QueryRunner } from 'typeorm';
import { RabbitModule } from '../rabbit/rabbit.module';

export interface BaseMigration {
  up(queryRunner: QueryRunner): Promise<void>;

  down(queryRunner: QueryRunner): Promise<void>;
}

interface MigrationModuleParams {
  migrations: Type<BaseMigration>[];
}

@Module({})
export class MigrationModule {
  static register({ migrations }: MigrationModuleParams): DynamicModule {
    return {
      module: MigrationModule,
      imports: [RabbitModule(MIGRATION_CLIENT), TypeOrmModule.forFeature([Migration])],
      providers: [
        MigrationService,
        ...migrations,
        {
          provide: MIGRATIONS,
          inject: migrations,
          useFactory: (...migrations) => migrations,
        },
      ],
    };
  }
}
