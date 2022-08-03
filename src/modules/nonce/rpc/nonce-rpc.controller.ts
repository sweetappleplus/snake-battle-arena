import { Controller, Inject } from '@nestjs/common';
import { CatcherMessagePattern } from 'lib/decorators/catcher-message-pattern.decorator';
import { INonceService } from '../service/nonce.service.interface';
import { INonceWithMessage } from 'lib/interfaces/models/nonce.interface';
import { NoncePattern } from 'lib/enums/models/nonce.enums';
import { NonceCreateDto, NonceValidateDto } from 'lib/dto/models/nonce.dto';

@Controller()
export class NonceRPCController {
  constructor(@Inject('INonceService') private readonly service: INonceService) {}

  @CatcherMessagePattern(NoncePattern.CREATE)
  create(dto: NonceCreateDto): Promise<INonceWithMessage> {
    return this.service.create(dto);
  }

  @CatcherMessagePattern(NoncePattern.VALIDATE)
  validate(dto: NonceValidateDto): Promise<boolean> {
    return this.service.validate(dto);
  }
}
