import { ApiProperty, PickType } from '@nestjs/swagger';
import { AccountBaseDto } from 'lib/dto/models/account.dto';
import { IAccountCreate } from '../service/account.service.interface';
import { IsOptional, IsString, Length } from 'class-validator';

export class AccountRegistrationDto
  extends PickType(AccountBaseDto, ['fullName', 'walletAddress', 'phone', 'email'] as const)
  implements Omit<IAccountCreate, 'lang'> {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @Length(11, 11)
  ref?: string;
}
