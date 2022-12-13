import { Module } from '@nestjs/common';
import { BattleSiteController } from './battle-site.controller';
import { BattleServiceModule } from '../../service/battle.service.module';

@Module({
  imports: [BattleServiceModule],
  controllers: [BattleSiteController],
})
export class BattleSiteModule {}
