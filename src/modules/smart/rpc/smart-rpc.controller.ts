import { Controller, Inject } from '@nestjs/common';
import { ISmartService } from '../service/smart.service.interface';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';

@Controller()
export class SmartRpcController {
  constructor(@Inject('ISmartService') private readonly service: ISmartService) {}

  @CatcherMessagePattern(SmartStatsEventPattern.WITHDRAW_BALANCE)
  withdraw(dto) {
    return this.service.createOrder(dto);
  }
}
