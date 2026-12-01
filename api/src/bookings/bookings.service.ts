import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingStatus } from '../generated/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  findSpaces() {
    return this.prisma.space.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  }

  async create(userId: string, dto: CreateBookingDto) {
    if (dto.endTime <= dto.startTime) {
      throw new ConflictException('End time must be later than start time');
    }
    const date = new Date(`${dto.date}T00:00:00.000Z`);
    const space = await this.prisma.space.findFirst({ where: { id: dto.spaceId, isActive: true } });
    if (!space) {
      throw new NotFoundException('The selected space is not available');
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date,
        status: { not: BookingStatus.CANCELLED },
        startTime: { lt: dto.endTime },
        endTime: { gt: dto.startTime },
      },
      select: { id: true },
    });
    if (conflict) {
      throw new ConflictException('This space already has a booking during that time');
    }

    return this.prisma.booking.create({
      data: { userId, spaceId: dto.spaceId, date, startTime: dto.startTime, endTime: dto.endTime },
      include: { space: true },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { space: true, user: { select: { id: true, name: true, email: true } } },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    });
  }
}