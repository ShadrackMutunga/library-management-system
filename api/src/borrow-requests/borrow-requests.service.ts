import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto, UpdateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    // Check if book exists and has copies
    const book = await this.prisma.book.findUnique({ where: { id: dto.bookId } });
    if (!book) throw new NotFoundException('Book not found');
    if (book.availableCopies <= 0) throw new BadRequestException('No copies available');

    // Set default due date to 14 days from now if not provided
    const dueDate = dto.dueDate ? new Date(dto.dueDate) : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate,
        status: 'PENDING',
      },
      include: { book: true, user: true },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { book: true, user: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
      include: { book: true, user: true },
    });
    if (!request) throw new NotFoundException('Borrow request not found');
    return request;
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.findOne(id);
    let fineAmount = request.fineAmount;

    // If returning late, calculate fine
    if (dto.status === 'RETURNED' && request.dueDate) {
      const returnDate = new Date();
      const ratePerDay = 1.5; // $1.50 per day late
      fineAmount = calculateFine(request.dueDate, returnDate, ratePerDay);
      
      // Increment available copies
      await this.prisma.book.update({
        where: { id: request.bookId },
        data: { availableCopies: { increment: 1 } },
      });
    }

    // If approving/borrowing, decrement available copies
    if ((dto.status === 'APPROVED' || dto.status === 'BORROWED') && request.status === 'PENDING') {
      await this.prisma.book.update({
        where: { id: request.bookId },
        data: { availableCopies: { decrement: 1 } },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        returnDate: dto.status === 'RETURNED' ? new Date() : undefined,
        fineAmount,
      },
      include: { book: true, user: true },
    });
  }
}