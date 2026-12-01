import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import type { AuthenticatedUser } from '../auth/jwt.strategy.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('users')
export class UsersController {
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  profile(@Req() request: { user: AuthenticatedUser }) {
    return request.user;
  }
}