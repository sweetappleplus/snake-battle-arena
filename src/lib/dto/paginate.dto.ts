import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IPaginateOptions } from '../interfaces/paginate.interface';

export class PaginateDto implements IPaginateOptions {
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 1 })
  page?: number = 1;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 10 })
  limit: number = 10;

  @Type(() => String)
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, default: '-createDate' })
  sort?: string = '-createDate';

  @Type(() => String)
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false })
  select?: string;
}
