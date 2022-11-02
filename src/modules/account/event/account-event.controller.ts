import { Controller, Inject } from '@nestjs/common';
import { CatcherEventPattern } from '../../../lib/decorators/catcher-event-pattern.decorator';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { IAccountService } from '../service/account.service.interface';

@Controller()
export class AccountEventController {
  constructor(@Inject('IAccountService') private readonly service: IAccountService) {}

  @CatcherEventPattern(SmartStatsEventPattern.DEPOSIT_BALANCE)
  deposit(dto: ISmartEvent) {
    return this.service.depositBalance(dto);
  }
}
