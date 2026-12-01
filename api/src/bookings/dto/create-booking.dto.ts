import { IsDateString, IsMilitaryTime, IsUUID } from 'class-validator';

export class CreateBookingDto {
  @IsUUID('4')
  spaceId: string;

  @IsDateString({ strict: true })
  date: string;

  @IsMilitaryTime()
  startTime: string;

  @IsMilitaryTime()
  endTime: string;
}