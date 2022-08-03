import { Module } from '@nestjs/common';
import { AccountServiceModule } from '../../service/account.service.module';
import { AccountAdminController } from './account-admin.controller';

@Module({
  imports: [AccountServiceModule],
  controllers: [AccountAdminController],
})
export class AccountAdminModule {}
