import { IBattleGameCreate } from '../service/battleGame.service.interface';
import { BattleGameBaseDto } from '../../../lib/dto/models/battleGame.dto';

export class BattleGameCreateDto extends BattleGameBaseDto implements IBattleGameCreate {}
