import {
  IsDateString,
  IsEmail,
  IsInt,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export default class CreateBookingDto {
  @IsString()
  @MinLength(2, {
    message: 'The name must be at least 2 characters long.',
  })
  @MaxLength(100, {
    message: 'The name must not be longer than 100 characters.',
  })
  name: string;

  @IsEmail({}, { message: 'A valid email address must be provided.' })
  email: string;

  @IsDateString({}, { message: 'A valid date must be provided.' })
  date: string;

  @IsInt({ message: 'The number of seats must be a positive integer.' })
  @Min(1, { message: 'At least 1 seat must be booked.' })
  @Max(10, { message: 'No more than 10 seats can be booked at once.' })
  seats: number;

  @IsString({ message: 'A valid movie ID must be provided.' })
  movieId: string;
}
