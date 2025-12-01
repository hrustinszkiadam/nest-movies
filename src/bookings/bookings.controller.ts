import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Redirect,
  Render,
  Res,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { MoviesService } from '@/movies/movies.service';
import { formatDate, getTomorrowDate } from './lib/utils';
import CreateBookingDto from './dto/create-booking.dto';
import type { Response } from 'express';
import { validate } from 'class-validator';

@Controller('bookings')
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
    private readonly moviesService: MoviesService,
  ) {}

  @Get()
  @Redirect('/bookings/new')
  getBookingsRoot() {}

  @Get('/new')
  @Render('booking-form')
  async getNewBookingForm() {
    const movies = await this.moviesService.findAll();
    return { movies, defaultDate: getTomorrowDate(), url: '/bookings/new' };
  }

  @Post()
  async createBooking(@Body() body: CreateBookingDto, @Res() res: Response) {
    const dto = new CreateBookingDto();
    dto.name = body.name;
    dto.email = body.email;
    dto.date = body.date;
    dto.seats = Number(body.seats);
    dto.movieId = body.movieId;
    const validationResult = await validate(dto);
    let errors: string[] = [];
    if (validationResult.length > 0) {
      errors = validationResult
        .map((err) => Object.values(err.constraints || {}))
        .flat();
    }
    if (new Date(dto.date) <= new Date()) {
      errors.push('The booking date must be in the future.');
    }
    const movie = await this.moviesService.findOne(dto.movieId);
    if (!movie) {
      errors.push('The selected movie does not exist.');
    } else if (new Date(dto.date) > movie.playedUntil) {
      errors.push(
        `The ${movie.title} film is only available until ${formatDate(movie.playedUntil)}.`,
      );
    }
    if (errors.length > 0) {
      return res.render('booking-form', {
        movies: await this.moviesService.findAll(),
        defaultDate: getTomorrowDate(),
        errors,
        url: '/bookings/new',
      });
    }

    try {
      const newBooking = await this.bookingsService.create({
        ...dto,
        date: new Date(dto.date),
        seats: dto.seats,
      });
      return res.redirect(`/bookings/${newBooking.id}?success=true`);
    } catch (error) {
      return res.render('booking-form', {
        movies: await this.moviesService.findAll(),
        defaultDate: getTomorrowDate(),
        errors: [(error as Error).message],
        url: '/bookings/new',
      });
    }
  }

  @Get(':id')
  @Render('booking-detail')
  async findOne(
    @Param('id') id: string,
    @Query('success') successParam: string,
  ) {
    const success = successParam === 'true';
    const booking = await this.bookingsService.findOne(id);

    return { booking, success, formatDate };
  }
}
