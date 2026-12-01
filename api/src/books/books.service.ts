import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(query: {
    genreId?: string;
    search?: string;
    page?: string;
    limit?: string;
  }) {
    const requestedPage = Number.parseInt(query.page ?? '1', 10);
    const requestedLimit = Number.parseInt(query.limit ?? '10', 10);
    const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
    const limit = Number.isFinite(requestedLimit)
      ? Math.min(100, Math.max(1, requestedLimit))
      : 10;
    const where: Prisma.BookWhereInput = {};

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

  async findOne(id: string) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: { genre: true },
    });
    if (!book) {
      throw new NotFoundException(`Book ${id} not found`);
    }
    return book;
  }

  create(createBookDto: CreateBookDto) {
    return this.prisma.book.create({
      data: createBookDto,
      include: { genre: true },
    });
  }

  async update(id: string, updateBookDto: UpdateBookDto) {
    await this.findOne(id);
    return this.prisma.book.update({
      where: { id },
      data: updateBookDto,
      include: { genre: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.book.delete({ where: { id } });
  }
}