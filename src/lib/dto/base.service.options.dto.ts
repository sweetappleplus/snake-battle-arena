import { IBaseServiceOptions } from '../services/base/base.service.interface';
import { IsOptional, IsString } from 'class-validator';

export class BaseServiceOptionsDto implements IBaseServiceOptions {
  @IsOptional()
  @IsString({ each: true })
  include?: string[];

  @IsOptional()
  order?: any;
}
