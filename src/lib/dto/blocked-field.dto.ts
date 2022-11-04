import { IBlockedField } from '../interfaces/blocked-field.inteface';
import { IsBoolean, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class BlockedFieldDto implements IBlockedField {
  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  blocked: boolean;
}
