var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { BorrowStatus } from '../generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { calculateFine } from './fine-calculator.js';
const DEFAULT_LOAN_DAYS = 14;
const FINE_RATE_PER_DAY = 1;
let BorrowRequestsService = class BorrowRequestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const bookIds = [...new Set(dto.bookIds)];
        const dueDate = dto.dueDate
            ? new Date(dto.dueDate)
            : new Date(Date.now() + DEFAULT_LOAN_DAYS * 24 * 60 * 60 * 1000);
        return this.prisma.$transaction(async (transaction) => {
            const books = await transaction.book.findMany({
                where: { id: { in: bookIds } },
                select: { id: true, totalCopies: true },
            });
            if (books.length !== bookIds.length) {
                throw new NotFoundException('One or more selected books were not found');
            }
            const createdRequests = [];
            for (const book of books) {
                const activeCount = await transaction.borrowRequest.count({
                    where: {
                        bookId: book.id,
                        status: { in: [BorrowStatus.REQUESTED, BorrowStatus.APPROVED, BorrowStatus.BORROWED] },
                    },
                });
                if (activeCount >= book.totalCopies) {
                    throw new ConflictException(`No copies are currently available for book ${book.id}`);
                }
                createdRequests.push(await transaction.borrowRequest.create({
                    data: { userId, bookId: book.id, dueDate },
                    include: { book: { include: { genre: true } } },
                }));
            }
            return createdRequests;
        });
    }
    findAll() {
        return this.prisma.borrowRequest.findMany({
            include: {
                book: { include: { genre: true } },
                user: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async update(id, dto) {
        const current = await this.prisma.borrowRequest.findUnique({ where: { id } });
        if (!current) {
            throw new NotFoundException(`Borrow request ${id} not found`);
        }
        const returnedAt = dto.status === BorrowStatus.RETURNED
            ? new Date(dto.returnedAt ?? Date.now())
            : null;
        const fineAmount = returnedAt
            ? calculateFine(current.dueDate, returnedAt, FINE_RATE_PER_DAY)
            : 0;
        return this.prisma.borrowRequest.update({
            where: { id },
            data: { status: dto.status, returnedAt, fineAmount },
            include: { book: { include: { genre: true } }, user: { select: { id: true, name: true, email: true } } },
        });
    }
};
BorrowRequestsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BorrowRequestsService);
export { BorrowRequestsService };
//# sourceMappingURL=borrow-requests.service.js.map