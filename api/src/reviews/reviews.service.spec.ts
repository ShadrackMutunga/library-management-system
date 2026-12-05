import { Test, TestingModule } from '@nestjs/testing';
import { ReviewsService } from './reviews.service';
import { PrismaService } from '../prisma/prisma.service';
import { ConflictException, NotFoundException } from '@nestjs/common';

describe('ReviewsService', () => {
  let service: ReviewsService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      book: { findUnique: jest.fn() },
      review: { create: jest.fn() },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReviewsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<ReviewsService>(ReviewsService);
  });

  it('should throw NotFoundException if book does not exist', async () => {
    prisma.book.findUnique.mockResolvedValue(null);
    await expect(service.create(1, { bookId: 99, rating: 5, comment: 'Great' })).rejects.toThrow(NotFoundException);
  });

  it('should throw ConflictException if user already reviewed', async () => {
    prisma.book.findUnique.mockResolvedValue({ id: 1 });
    prisma.review.create.mockRejectedValue({ code: 'P2002' });
    await expect(service.create(1, { bookId: 1, rating: 5, comment: 'Great' })).rejects.toThrow(ConflictException);
  });
});