import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { config } from 'config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { CommonModule } from './lib/modules/common/common.module';
import { TokenModule } from './modules/token/token.module';
import { AccountModule } from './modules/account/account.module';
import { RequestHandler } from './lib/middlewares/request-handler.middleware';
import { Bulkhead } from './lib/middlewares/bulkhead.middleware';
import { NonceModule } from './modules/nonce/nonce.module';
import { AuthGuard } from './lib/guards/auth.guard';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MigrationModule } from 'lib/modules/migration/migration.module';
import { migrations } from './migrations';
import { ShutdownServiceModule } from './lib/modules/shutdown/shutdown.service.module';
import { TransactionModule } from './modules/transaction/transaction.module';
import { BattleModule } from './modules/battle/battle.module';
import { BattleGameModule } from './modules/battleGame/battleGame.module';
import { SmartModule } from './modules/smart/smart.module';
import { ExternalSubscriberModule } from './modules/external-subscriber/external-subscriber.module';
import { ScoreStatsModule } from './modules/scoreStats/score-stats.module';
import { SmartEventModule } from './modules/smart-event/smart-event.module';

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => configService.get('postgres'),
      inject: [ConfigService],
    }),
    CommonModule.register({ AuthGuard, config }),
    ScheduleModule.forRoot(),
    ShutdownServiceModule,
    ExternalSubscriberModule,
    AccountModule,
    BattleModule,
    BattleGameModule,
    NonceModule,
    TokenModule,
    TransactionModule,
    ScoreStatsModule,
    SmartModule,
    SmartEventModule,
    MigrationModule.register({ migrations }),
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestHandler, Bulkhead).forRoutes('/');
  }
}
