import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { MoviesModule } from '@/movies/movies.module';
import { DatabaseModule } from '@/database/database.module';

@Module({
  imports: [MoviesModule, DatabaseModule],
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}
