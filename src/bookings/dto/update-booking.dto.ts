import CreateBookingDto from './create-booking.dto';
import { PartialType } from '@nestjs/mapped-types';

export default class UpdateBookingDto extends PartialType(CreateBookingDto) {}
