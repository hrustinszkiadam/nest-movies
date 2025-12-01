import { Module } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { DatabaseModule } from '@/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [MoviesService],
  exports: [MoviesService],
})
export class MoviesModule {}
