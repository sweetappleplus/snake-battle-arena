import { Module } from '@nestjs/common';
import { NONCE_CLIENT } from '../nonce.constants';
import { NonceService } from './nonce.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nonce } from 'modules/nonce/service/nonce.entity';
import { RabbitModule } from 'lib/modules/rabbit/rabbit.module';

@Module({
  imports: [TypeOrmModule.forFeature([Nonce]), RabbitModule(NONCE_CLIENT)],
  providers: [{ provide: 'INonceService', useClass: NonceService }],
  exports: [{ provide: 'INonceService', useClass: NonceService }],
})
export class NonceServiceModule {}
