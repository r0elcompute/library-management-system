import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  author: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(17)
  isbn: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  totalCopies?: number;

  @IsUUID('4')
  genreId: string;
}