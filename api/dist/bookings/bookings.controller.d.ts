import { AuthenticatedUser } from '../auth/jwt.strategy.js';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    findSpaces(): import("../generated/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        capacity: number;
        isActive: boolean;
    }[]>;
    create(request: {
        user: AuthenticatedUser;
    }, dto: CreateBookingDto): Promise<{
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
        status: import("../generated/enums.js").BookingStatus;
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
        status: import("../generated/enums.js").BookingStatus;
        date: Date;
        startTime: string;
        endTime: string;
        spaceId: string;
    })[]>;
}
