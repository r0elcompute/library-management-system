var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
let BooksService = class BooksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll(query) {
        const requestedPage = Number.parseInt(query.page ?? '1', 10);
        const requestedLimit = Number.parseInt(query.limit ?? '10', 10);
        const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
        const limit = Number.isFinite(requestedLimit)
            ? Math.min(100, Math.max(1, requestedLimit))
            : 10;
        const where = {};
        if (query.genreId) {
            where.genreId = query.genreId;
        }
        if (query.search?.trim()) {
            const search = query.search.trim();
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { author: { contains: search, mode: 'insensitive' } },
            ];
        }
        return this.prisma.book.findMany({
            where,
            include: { genre: true },
            orderBy: { title: 'asc' },
            skip: (page - 1) * limit,
            take: limit,
        });
    }
    async findOne(id) {
        const book = await this.prisma.book.findUnique({
            where: { id },
            include: { genre: true },
        });
        if (!book) {
            throw new NotFoundException(`Book ${id} not found`);
        }
        return book;
    }
    create(createBookDto) {
        return this.prisma.book.create({
            data: createBookDto,
            include: { genre: true },
        });
    }
    async update(id, updateBookDto) {
        await this.findOne(id);
        return this.prisma.book.update({
            where: { id },
            data: updateBookDto,
            include: { genre: true },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.book.delete({ where: { id } });
    }
};
BooksService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BooksService);
export { BooksService };
//# sourceMappingURL=books.service.js.map