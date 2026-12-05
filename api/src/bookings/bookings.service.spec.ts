import { Test, TestingModule } from '@nestjs/testing';
import { BookingsService } from './bookings.service';
import { PrismaService } from '../prisma/prisma.service';
import { ConflictException, NotFoundException } from '@nestjs/common';

describe('BookingsService', () => {
  let service: BookingsService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      space: { findUnique: jest.fn() },
      booking: { findFirst: jest.fn(), create: jest.fn() },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  it('should throw NotFoundException if space does not exist', async () => {
    prisma.space.findUnique.mockResolvedValue(null);
    await expect(service.create(1, { spaceId: 99, date: '2023-10-10', startTime: '10:00', endTime: '11:00' })).rejects.toThrow(NotFoundException);
  });

  it('should throw ConflictException if booking overlaps', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1 });
    prisma.booking.findFirst.mockResolvedValue({ id: 10 }); // Overlap found
    await expect(service.create(1, { spaceId: 1, date: '2023-10-10', startTime: '10:00', endTime: '11:00' })).rejects.toThrow(ConflictException);
  });
});