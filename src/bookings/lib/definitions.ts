import { Movie } from '@/movies/lib/definitions';
import { BookingsTable } from '@/database/schema';

export type Booking = typeof BookingsTable.$inferSelect;
export type NewBooking = typeof BookingsTable.$inferInsert;
export type BookingWithMovie = Booking & {
  movie: Movie;
};
