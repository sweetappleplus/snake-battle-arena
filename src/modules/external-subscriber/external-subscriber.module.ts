import { Module } from '@nestjs/common';
import { ExternalSubscriberController } from './external-subscriber.controller';

@Module({ controllers: [ExternalSubscriberController] })
export class ExternalSubscriberModule {}
