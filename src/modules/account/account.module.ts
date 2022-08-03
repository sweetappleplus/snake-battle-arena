import { Module } from '@nestjs/common';
import { AccountRPCModule } from './rpc/account-rpc.module';
import { AccountSiteModule } from './web/site/account-site.module';
import { AccountAdminModule } from './web/admin/account-admin.module';

@Module({
  imports: [AccountRPCModule, AccountSiteModule, AccountAdminModule],
})
export class AccountModule {}
