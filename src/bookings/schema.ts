import {
  uuid,
  pgTable,
  smallint,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';
import { createdAt, id, updatedAt } from '@/database/schema/helpers';
import { MoviesTable } from '@/database/schema';
import { relations } from 'drizzle-orm';

export const BookingsTable = pgTable('bookings', {
  id,
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 100 }).notNull(),
  date: timestamp('date', { withTimezone: true }).notNull(),
  seats: smallint('seats').notNull(),
  movieId: uuid('movie_id')
    .notNull()
    .references(() => MoviesTable.id, { onDelete: 'cascade' }),
  createdAt,
  updatedAt,
});

export const BookingsRelations = relations(BookingsTable, ({ one }) => ({
  movie: one(MoviesTable, {
    fields: [BookingsTable.movieId],
    references: [MoviesTable.id],
  }),
}));
