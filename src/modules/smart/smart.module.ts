import { Module } from '@nestjs/common';
import { SmartServiceModule } from './service/smart.service.module';

@Module({
  imports: [SmartServiceModule],
})
export class SmartModule {}
