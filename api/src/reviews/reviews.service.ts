import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateReviewDto) {
    // Check if book exists
    const book = await this.prisma.book.findUnique({ where: { id: dto.bookId } });
    if (!book) throw new NotFoundException('Book not found');

    try {
      return await this.prisma.review.create({
        data: {
          userId,
          bookId: dto.bookId,
          rating: dto.rating,
          comment: dto.comment,
        },
        include: { user: true },
      });
    } catch (error) {
      // Catch the unique constraint violation (user already reviewed this book)
      if (error.code === 'P2002') {
        throw new ConflictException('You have already reviewed this book.');
      }
      throw error;
    }
  }

  async findByBookId(bookId: number) {
    return this.prisma.review.findMany({
      where: { bookId },
      include: { user: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}