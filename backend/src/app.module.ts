import { Module } from '@nestjs/common';
import { CacheModule } from './cache/cache.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [CacheModule, ProductsModule],
})
export class AppModule {}
