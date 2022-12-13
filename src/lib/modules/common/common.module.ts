import { DynamicModule, Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerGuard } from '../../guards/throttler.guard';
import { GUARD_SERVICE } from '../../guards/auth.guard';
import { RabbitModule } from '../rabbit/rabbit.module';

interface CommonModuleParams {
  AuthGuard: any;
  config?: () => any;
}

@Module({})
export class CommonModule {
  static register({ AuthGuard, config }: CommonModuleParams): DynamicModule {
    return {
      module: CommonModule,
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          load: [config],
        }),
        RabbitModule(GUARD_SERVICE),
        ThrottlerModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: () => ({
            ttl: 60,
            limit: 250,
          }),
        }),
      ],
      providers: [
        {
          provide: APP_GUARD,
          useClass: ThrottlerGuard,
        },
        {
          provide: APP_GUARD,
          useClass: AuthGuard,
        },
      ],
    };
  }
}
