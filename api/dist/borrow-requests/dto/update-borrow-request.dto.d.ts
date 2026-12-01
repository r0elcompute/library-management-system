import { BorrowStatus } from '../../generated/enums.js';
export declare class UpdateBorrowRequestDto {
    status: BorrowStatus;
    returnedAt?: string;
}
