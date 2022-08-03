import { IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AccountDto } from 'lib/dto/models/account.dto';
import { IAccountEntityTokens } from '../service/account.service.interface';
import { Type } from 'class-transformer';

export class AccountTokensDto implements IAccountEntityTokens {
  @IsNotEmpty()
  @ApiProperty({ type: AccountDto })
  @ValidateNested()
  @Type(() => AccountDto)
  account: AccountDto;

  @IsString()
  @ApiProperty()
  @IsOptional()
  accessToken: string;

  @IsString()
  @ApiProperty()
  @IsOptional()
  refreshToken: string;
}
