import { IsOptional, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IIdFieldQuery } from '../interfaces/id-field.query.interface';

export class IdFieldQueryDto implements IIdFieldQuery {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsUUID()
  id?: string;
}
