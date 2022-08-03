import { IEntity } from '../interfaces/entity.interface';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class BaseDto implements IEntity {
  @IsNotEmpty()
  @ApiProperty()
  @IsUUID()
  id: string;

  @ApiProperty()
  createDate: Date;

  @ApiProperty()
  updateDate: Date;
}
