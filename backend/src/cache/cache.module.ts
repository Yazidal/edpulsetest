import { Global, Module } from '@nestjs/common';
import { CacheService } from './cache.service';

@Global() // pour l'injecter partout sans import explicite
@Module({
  providers: [CacheService],
  exports: [CacheService],
})
export class CacheModule {}
