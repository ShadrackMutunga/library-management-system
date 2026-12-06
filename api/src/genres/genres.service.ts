import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto, UpdateGenreDto } from './dto/create-genre.dto';

@Injectable()
export class GenresService {
  constructor(private prisma: PrismaService) {}

  create(createGenreDto: CreateGenreDto) {
    return this.prisma.genre.create({
      data: { name: createGenreDto.name },
    });
  }

  findAll() {
    return this.prisma.genre.findMany({
      include: { books: true },
    });
  }

  findOne(id: number) {
    return this.prisma.genre.findUnique({
      where: { id },
      include: { books: true },
    });
  }

  update(id: number, updateGenreDto: UpdateGenreDto) {
    return this.prisma.genre.update({
      where: { id },
      data: { ...updateGenreDto },
    });
  }

  remove(id: number) {
    return this.prisma.genre.delete({
      where: { id },
    });
  }
}