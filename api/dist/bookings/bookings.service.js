var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingStatus } from '../generated/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
let BookingsService = class BookingsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findSpaces() {
        return this.prisma.space.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
    }
    async create(userId, dto) {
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
};
BookingsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BookingsService);
export { BookingsService };
//# sourceMappingURL=bookings.service.js.map