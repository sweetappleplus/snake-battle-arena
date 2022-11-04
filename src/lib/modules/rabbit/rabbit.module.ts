import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

export const RabbitModule = (serviceName: string) =>
  ClientsModule.registerAsync([
    {
      name: serviceName,
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        name: serviceName,
        transport: Transport.RMQ,
        options: configService.get('rmq'),
      }),
    },
  ]);
