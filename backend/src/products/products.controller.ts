import { Controller, Get, Query, UseFilters } from '@nestjs/common';
import { CacheService } from '../cache/cache.service';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';
import { QueryProductsDto } from './dto/query-products.dto';
import type { ProductsListResult } from './products.service';
import { ProductsService } from './products.service';

@Controller('products')
@UseFilters(HttpExceptionFilter)
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly cacheService: CacheService,
  ) {}

  @Get()
  findAll(@Query() query: QueryProductsDto): ProductsListResult {
    const cacheKey = `products:${JSON.stringify(query)}`;
    const cached = this.cacheService.get<ProductsListResult>(cacheKey);
    if (cached) return cached;

    const result = this.productsService.findAll(query);
    this.cacheService.set(cacheKey, result);
    return result;
  }
}
