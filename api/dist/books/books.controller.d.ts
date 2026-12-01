import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { BooksService } from './books.service.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: {
        genreId?: string;
        search?: string;
        page?: string;
        limit?: string;
    }): import("../generated/internal/prismaNamespace.js").PrismaPromise<({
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
    })[]>;
    findOne(id: string): Promise<{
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
    }>;
    create(createBookDto: CreateBookDto): import("../generated/models.js").Prisma__BookClient<{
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
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/internal/prismaNamespace.js").GlobalOmitConfig | undefined;
    }>;
    update(id: string, updateBookDto: UpdateBookDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
