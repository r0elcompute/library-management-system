import { BorrowStatus } from '../generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
export declare class BorrowRequestsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateBorrowRequestDto): Promise<({
        book: {
            genre: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            title: string;
            author: string;
            isbn: string;
            totalCopies: number;
            publishedYear: number | null;
            genreId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        bookId: string;
        userId: string;
        status: BorrowStatus;
        dueDate: Date;
        returnedAt: Date | null;
        fineAmount: number;
    })[]>;
    findAll(): import("../generated/internal/prismaNamespace.js").PrismaPromise<({
        user: {
            id: string;
            name: string;
            email: string;
        };
        book: {
            genre: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            title: string;
            author: string;
            isbn: string;
            totalCopies: number;
            publishedYear: number | null;
            genreId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        bookId: string;
        userId: string;
        status: BorrowStatus;
        dueDate: Date;
        returnedAt: Date | null;
        fineAmount: number;
    })[]>;
    update(id: string, dto: UpdateBorrowRequestDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        book: {
            genre: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            title: string;
            author: string;
            isbn: string;
            totalCopies: number;
            publishedYear: number | null;
            genreId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        bookId: string;
        userId: string;
        status: BorrowStatus;
        dueDate: Date;
        returnedAt: Date | null;
        fineAmount: number;
    }>;
}
