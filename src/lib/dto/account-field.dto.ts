import { IsNotEmpty, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AccountDto } from './models/account.dto';
import { Type } from 'class-transformer';
import { IAccountField } from '../interfaces/account-field.interface';

export class AccountFieldDto implements IAccountField {
  @ApiProperty({ required: false, type: () => AccountDto })
  @IsNotEmpty()
  @Type(() => AccountDto)
  @ValidateNested()
  account: string | AccountDto;
}
