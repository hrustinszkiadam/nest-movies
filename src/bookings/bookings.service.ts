import { Inject, Injectable } from '@nestjs/common';
import { BookingWithMovie, NewBooking } from './lib/definitions';
import { DATABASE_CONNECTION_STRING } from '@/database/lib/constants';
import type { TDatabase } from '@/database/lib/definitions';
import { eq } from 'drizzle-orm';
import { BookingsTable } from '@/database/schema';

@Injectable()
export class BookingsService {
  constructor(
    @Inject(DATABASE_CONNECTION_STRING)
    private readonly db: TDatabase,
  ) {}

  async findOne(id: string): Promise<BookingWithMovie | null> {
    const booking = await this.db.query.BookingsTable.findFirst({
      where: (bookingsTable) => eq(bookingsTable.id, id),
      with: { movie: true },
    });
    return booking || null;
  }

  async create(bookingData: NewBooking): Promise<BookingWithMovie> {
    const [newBooking] = await this.db
      .insert(BookingsTable)
      .values(bookingData)
      .returning();

    if (!newBooking) {
      throw new Error('Failed to create booking');
    }
    const bookingWithMovie = await this.findOne(newBooking.id);
    if (!bookingWithMovie) {
      throw new Error('Failed to retrieve booking after creation');
    }
    return bookingWithMovie;
  }
}
