import { Module } from '@nestjs/common';
import { AccountServiceModule } from '../../service/account.service.module';
import { AccountSiteController } from './account-site.controller';

@Module({
  imports: [AccountServiceModule],
  controllers: [AccountSiteController],
})
export class AccountSiteModule {}
