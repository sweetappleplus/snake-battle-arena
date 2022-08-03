import { IsEnum, IsNotEmpty } from 'class-validator';
import { Lang } from '../enums/common.enums';
import { ApiProperty } from '@nestjs/swagger';
import { ILangField } from '../interfaces/lang-field.interface';

export class LangFieldDto implements ILangField {
  @IsNotEmpty()
  @IsEnum(Lang)
  @ApiProperty({ enum: Lang, enumName: 'Lang' })
  lang: Lang;
}
