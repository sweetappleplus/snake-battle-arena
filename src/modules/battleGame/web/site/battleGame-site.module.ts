import { Module } from '@nestjs/common';
import { BattleGameServiceModule } from '../../service/battleGame.service.module';
import { BattleGameSiteController } from './battleGame-site.controller';

@Module({
  imports: [BattleGameServiceModule],
  controllers: [BattleGameSiteController],
})
export class BattleGameSiteModule {}
