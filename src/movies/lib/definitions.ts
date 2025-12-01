import { MoviesTable } from '@/database/schema';

export type Movie = typeof MoviesTable.$inferSelect;
export type NewMovie = typeof MoviesTable.$inferInsert;
