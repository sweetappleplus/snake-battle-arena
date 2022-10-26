import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';
import { Currency } from '../../../lib/enums/common.enums';
import { IBattleListEntityQuery } from '../service/battle.service.interface';
import { Transform } from 'class-transformer';

export class BattleListDto implements Omit<IBattleListEntityQuery, 'account'> {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  amount?: number;

  @ApiProperty({ enum: Currency, enumName: 'Currency', required: false })
  @IsOptional()
  @IsEnum(Currency)
  currency?: Currency;
}
