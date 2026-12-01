import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    // 1. Check if space exists
    const space = await this.prisma.space.findUnique({ where: { id: dto.spaceId } });
    if (!space) throw new NotFoundException('Space not found');

    // 2. Conflict check: find overlapping bookings for the same space and date
    const overlap = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: new Date(dto.date),
        OR: [
          {
            startTime: { lt: new Date(dto.endTime) },
            endTime: { gt: new Date(dto.startTime) }
          }
        ]
      }
    });

    if (overlap) {
      throw new ConflictException('This time slot is already booked for the selected space.');
    }

    // 3. Create the booking
    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: new Date(dto.date),
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
      },
      include: { space: true, user: true },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: { space: true, user: true },
      orderBy: { date: 'desc' },
    });
  }
}