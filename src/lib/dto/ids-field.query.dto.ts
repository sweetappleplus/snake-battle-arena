import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';
import { IIdsFieldQuery } from '../interfaces/ids-field.query.interface';

export class IdsFieldQueryDto implements IIdsFieldQuery {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsUUID('all', { each: true })
  ids?: string[];
}
