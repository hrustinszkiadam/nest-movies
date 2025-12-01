import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MoviesService } from '@/movies/movies.service';

@Injectable()
export class AppService {
  constructor(
    private readonly configService: ConfigService,
    private readonly moviesService: MoviesService,
  ) {}

  getHealth(): string {
    return 'Ok!';
  }

  async seedDatabase(password: string): Promise<void> {
    const seedPassword = this.configService.getOrThrow<string>('SEED_PASSWORD');
    if (password !== seedPassword) {
      throw new UnauthorizedException('Invalid seed password');
    }
    await this.moviesService.seedMovies();
  }
}
