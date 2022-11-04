import { PickType } from '@nestjs/swagger';
import { AccountBaseDto } from 'lib/dto/models/account.dto';
import { IAccountCreate } from '../service/account.service.interface';

export class AccountRegistrationDto
  extends PickType(AccountBaseDto, ['walletAddress', 'nickname'] as const)
  implements Omit<IAccountCreate, 'lang'> {}
