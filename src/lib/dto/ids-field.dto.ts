import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { IIdsField } from '../interfaces/ids-field.interface';

export class IdsFieldDto implements IIdsField {
  @ApiProperty()
  @IsNotEmpty()
  @IsUUID('all', { each: true })
  ids: string[];
}
