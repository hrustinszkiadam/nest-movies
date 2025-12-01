import { DATABASE_CONNECTION_STRING } from '@/database/lib/constants';
import type { TDatabase } from '@/database/lib/definitions';
import { Inject, Injectable } from '@nestjs/common';
import { Movie } from '@/movies/lib/definitions';
import { eq, gt } from 'drizzle-orm';
import { placeholderMovies } from '@/movies/lib/placeholder-data';
import { MoviesTable } from '@/database/schema';

@Injectable()
export class MoviesService {
  constructor(
    @Inject(DATABASE_CONNECTION_STRING)
    private readonly db: TDatabase,
  ) {}

  async findAll(): Promise<Movie[]> {
    const movies = await this.db.query.MoviesTable.findMany({
      where: (moviesTable) => gt(moviesTable.playedUntil, new Date()),
      orderBy: (moviesTable) => {
        return [moviesTable.playedUntil, moviesTable.title];
      },
    });
    return movies;
  }

  async findOne(id: Movie['id']): Promise<Movie | null> {
    const movie = await this.db.query.MoviesTable.findFirst({
      where: (moviesTable) => eq(moviesTable.id, id),
    });
    return movie || null;
  }

  async seedMovies(): Promise<void> {
    const movies = placeholderMovies(new Date());

    const seedMoviesTransaction = this.db.transaction(async (tx) => {
      await tx.delete(MoviesTable).execute();
      const rows = await tx.insert(MoviesTable).values(movies).returning();
      if (rows.length === 0) {
        tx.rollback();
        throw new Error('Seeding movies failed');
      }
    });

    return await seedMoviesTransaction;
  }
}
