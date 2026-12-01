import { IsDateString, IsEnum, IsOptional } from 'class-validator';
import { BorrowStatus } from '../../generated/enums.js';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  @IsOptional()
  @IsDateString()
  returnedAt?: string;
}