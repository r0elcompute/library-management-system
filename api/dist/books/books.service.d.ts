import { Prisma } from '../generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
export declare class BooksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(query: {
        genreId?: string;
        search?: string;
        page?: string;
        limit?: string;
    }): Prisma.PrismaPromise<({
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
    create(createBookDto: CreateBookDto): Prisma.Prisma__BookClient<{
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
        omit: Prisma.GlobalOmitConfig | undefined;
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
