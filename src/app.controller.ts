import { Controller, Get, Query, Redirect, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { type Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Redirect('/bookings/new')
  getRoot() {}

  @Get('health')
  getHealth(): string {
    return this.appService.getHealth();
  }

  @Get('seed')
  async seedDatabase(
    @Query('password') password: string,
    @Res() res: Response,
  ): Promise<void> {
    try {
      await this.appService.seedDatabase(password);
      res.render('seed', { title: 'Seed Success' });
    } catch (error) {
      res.status(500).render('seed', {
        title: 'Seed Error',
        error: (error as Error).message || 'An unknown error occurred',
      });
    }
  }
}
