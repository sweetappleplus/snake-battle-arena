import { Module } from '@nestjs/common';
import { AccountService } from 'modules/account/service/account.service';
import { ACCOUNT_CLIENT } from '../account.constants';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Account } from 'modules/account/service/account.entity';
import { RabbitModule } from 'lib/modules/rabbit/rabbit.module';

@Module({
  imports: [TypeOrmModule.forFeature([Account]), RabbitModule(ACCOUNT_CLIENT)],
  providers: [{ provide: 'IAccountService', useClass: AccountService }],
  exports: [{ provide: 'IAccountService', useClass: AccountService }],
})
export class AccountServiceModule {}
