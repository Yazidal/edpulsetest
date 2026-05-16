import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Min } from 'class-validator';

export class QueryProductsDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  @IsIn(['Electronics', 'Clothing', 'Food', 'Books', 'Sports'])
  category?: string;

  @IsOptional()
  @IsIn(['in_stock', 'low_stock', 'out_of_stock'])
  stock_status?: string;
}
