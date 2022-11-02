import { Module } from '@nestjs/common';
import { AccountServiceModule } from '../service/account.service.module';
import { AccountEventController } from './account-event.controller';

@Module({ imports: [AccountServiceModule], controllers: [AccountEventController] })
export class AccountEventModule {}
