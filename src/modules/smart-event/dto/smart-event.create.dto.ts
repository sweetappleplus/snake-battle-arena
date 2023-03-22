import { SmartEventBaseDto } from '../../../lib/dto/models/smart-event.dto';
import { ISmartEventCreate } from '../service/smart.service.interface';

export class SmartEventCreateDto extends SmartEventBaseDto implements ISmartEventCreate {}
