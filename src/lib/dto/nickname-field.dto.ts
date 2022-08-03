import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { INickNameField } from '../interfaces/nickname-field.inteface';

export class NicknameFieldDto implements INickNameField {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  nickname: string;
}
