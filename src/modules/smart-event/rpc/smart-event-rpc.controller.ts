import { Controller, Inject } from '@nestjs/common';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { plainModelToClass } from '../../../lib/utils/helpers/entity.helper';
import { SmartEventPattern } from '../../../lib/enums/models/smart-event.enums';
import { ISmartEventService } from '../service/smart.service.interface';
import { SmartEventCreateDto } from '../dto/smart-event.create.dto';
import { SmartEventDto } from '../../../lib/dto/models/smart-event.dto';
import { SmartEventRPCQueryDto } from '../dto/smart-event.query.dto';

@Controller()
export class SmartEventRpcController {
  constructor(@Inject('ISmartEventService') private readonly service: ISmartEventService) {}

  @CatcherMessagePattern(SmartEventPattern.CREATE)
  async create(dto: SmartEventCreateDto): Promise<SmartEventDto> {
    const transaction = await this.service.create(dto);
    return plainModelToClass(SmartEventDto, transaction);
  }

  @CatcherMessagePattern(SmartEventPattern.FIND_ONE)
  async findOne({ query, options }: SmartEventRPCQueryDto): Promise<SmartEventDto> {
    const transaction = await this.service.findOne(query, options);
    return plainModelToClass(SmartEventDto, transaction);
  }
}
