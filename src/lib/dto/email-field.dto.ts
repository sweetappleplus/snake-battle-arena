import { IsEmail, IsNotEmpty } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IEmailField } from '../interfaces/email-field.interface';

export class EmailFieldDto implements IEmailField {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  @Transform(({ value }) => value?.toLowerCase())
  email: string;
}
