import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber } from 'class-validator';
import { Currency } from '../../../lib/enums/common.enums';
import { IAutoBattleCreate } from '../service/battle.service.interface';

export class BattleAutoCreateDto implements Omit<IAutoBattleCreate, 'creator'> {
  @ApiProperty({ required: false })
  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @ApiProperty({ enum: Currency, enumName: 'Currency', required: false })
  @IsNotEmpty()
  @IsEnum(Currency)
  currency: Currency;
}
