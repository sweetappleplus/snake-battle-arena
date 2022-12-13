import { IUidField } from '../interfaces/uid-filed.interface';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UidFieldDto implements IUidField {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @MaxLength(11)
  uid: string;
}
