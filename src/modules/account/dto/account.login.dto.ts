import { NonceCreateDto, NonceValidateDto } from 'lib/dto/models/nonce.dto';
import { IAccountLogin, IAccountLoginConfirm } from '../service/account.service.interface';
import { OmitType } from '@nestjs/swagger';

export class AccountLoginDto extends OmitType(NonceCreateDto, ['lang']) implements Omit<IAccountLogin, 'lang'> {}

export class AccountLoginConfirmDto
  extends NonceValidateDto
  implements Omit<IAccountLoginConfirm, 'ip' | 'userAgent'> {}
