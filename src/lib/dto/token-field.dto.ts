import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ITokenField } from '../interfaces/token-field.interface';

export class TokenFieldDto implements ITokenField {
  @IsString()
  @IsNotEmpty()
  @MinLength(7)
  @ApiProperty()
  token: string;
}
