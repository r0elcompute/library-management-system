import { AuthenticatedUser } from '../auth/jwt.strategy.js';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
export declare class BorrowRequestsController {
    private readonly borrowRequestsService;
    constructor(borrowRequestsService: BorrowRequestsService);
    create(request: {
        user: AuthenticatedUser;
    }, dto: CreateBorrowRequestDto): Promise<({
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
        status: import("../generated/enums.js").BorrowStatus;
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
        status: import("../generated/enums.js").BorrowStatus;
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
        status: import("../generated/enums.js").BorrowStatus;
        dueDate: Date;
        returnedAt: Date | null;
        fineAmount: number;
    }>;
}
