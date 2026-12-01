import { IsInt, IsOptional, IsDateString } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}

export class UpdateBorrowRequestDto {
  @IsOptional()
  status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'BORROWED' | 'RETURNED';
}