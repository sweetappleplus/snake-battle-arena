import { Inject, Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { Migration } from './migration.entity';
import { BaseMigration } from './migration.module';
import { MigrationStatus } from '../../enums/migration.enums';
import { IMigrationBase } from '../../interfaces/models/migration.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Connection, Repository } from 'typeorm';

export const MIGRATIONS = 'MIGRATIONS';

@Injectable()
export class MigrationService implements OnApplicationBootstrap {
  readonly logger: Logger = new Logger();

  constructor(
    @InjectRepository(Migration) protected repository: Repository<Migration>,
    @Inject(MIGRATIONS) private readonly migrations: BaseMigration[],
    private connection: Connection,
  ) {}

  async onApplicationBootstrap() {
    const queryRunner = this.connection.createQueryRunner();

    for (const factory of this.migrations) {
      const name = factory.constructor.name;

      const existSuccess = (await this.repository.count({ where: { name, status: MigrationStatus.SUCCESS } })) !== 0;

      if (existSuccess) {
        continue;
      }

      await this.createOrUpdate({ name, status: MigrationStatus.AWAIT });

      try {
        await factory.up(queryRunner);
        await this.createOrUpdate({ name, status: MigrationStatus.SUCCESS });
      } catch (e) {
        this.logger.error(`Migration ${name} fail with error ${e.message}`);
        await this.createOrUpdate({ name, status: MigrationStatus.FAIL, errorMessage: e.message.toString() });
        await factory.down(queryRunner);
        return;
      }
    }
  }

  private async createOrUpdate(data: IMigrationBase) {
    await this.repository.upsert(data, { conflictPaths: ['name'], skipUpdateIfNoValuesChanged: true });
  }
}
