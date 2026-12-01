import { BookingStatus } from '../generated/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
export declare class BookingsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findSpaces(): import("../generated/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        capacity: number;
        isActive: boolean;
    }[]>;
    create(userId: string, dto: CreateBookingDto): Promise<{
        space: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            capacity: number;
            isActive: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: BookingStatus;
        date: Date;
        startTime: string;
        endTime: string;
        spaceId: string;
    }>;
    findAll(): import("../generated/internal/prismaNamespace.js").PrismaPromise<({
        user: {
            id: string;
            name: string;
            email: string;
        };
        space: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            capacity: number;
            isActive: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: BookingStatus;
        date: Date;
        startTime: string;
        endTime: string;
        spaceId: string;
    })[]>;
}
