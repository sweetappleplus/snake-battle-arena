import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { INameField } from '../interfaces/name-field.interface';

export class NameFieldDto implements INameField {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;
}
