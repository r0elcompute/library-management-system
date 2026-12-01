import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Role } from '../generated/enums.js';
import { AuthenticatedUser } from '../auth/jwt.strategy.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get('spaces')
  findSpaces() {
    return this.bookingsService.findSpaces();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() request: { user: AuthenticatedUser }, @Body() dto: CreateBookingDto) {
    return this.bookingsService.create(request.user.userId, dto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAll() {
    return this.bookingsService.findAll();
  }
}