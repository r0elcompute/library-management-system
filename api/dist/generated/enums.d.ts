export declare const Role: {
    readonly PATRON: "PATRON";
    readonly LIBRARIAN: "LIBRARIAN";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const BorrowStatus: {
    readonly REQUESTED: "REQUESTED";
    readonly APPROVED: "APPROVED";
    readonly BORROWED: "BORROWED";
    readonly RETURNED: "RETURNED";
    readonly REJECTED: "REJECTED";
};
export type BorrowStatus = (typeof BorrowStatus)[keyof typeof BorrowStatus];
export declare const BookingStatus: {
    readonly REQUESTED: "REQUESTED";
    readonly CONFIRMED: "CONFIRMED";
    readonly CANCELLED: "CANCELLED";
};
export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus];
