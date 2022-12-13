import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IIdField } from '../interfaces/id-field.interface';

export class IdFieldDto implements IIdField {
  @IsUUID()
  @ApiProperty()
  id: string;
}
