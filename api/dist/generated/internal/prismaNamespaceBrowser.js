import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    Genre: 'Genre',
    Book: 'Book',
    Review: 'Review',
    BorrowRequest: 'BorrowRequest',
    Space: 'Space',
    Booking: 'Booking'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const GenreScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const BookScalarFieldEnum = {
    id: 'id',
    title: 'title',
    author: 'author',
    isbn: 'isbn',
    totalCopies: 'totalCopies',
    publishedYear: 'publishedYear',
    description: 'description',
    genreId: 'genreId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ReviewScalarFieldEnum = {
    id: 'id',
    rating: 'rating',
    comment: 'comment',
    bookId: 'bookId',
    userId: 'userId',
    createdAt: 'createdAt'
};
export const BorrowRequestScalarFieldEnum = {
    id: 'id',
    status: 'status',
    dueDate: 'dueDate',
    returnedAt: 'returnedAt',
    fineAmount: 'fineAmount',
    userId: 'userId',
    bookId: 'bookId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const SpaceScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    capacity: 'capacity',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const BookingScalarFieldEnum = {
    id: 'id',
    date: 'date',
    startTime: 'startTime',
    endTime: 'endTime',
    status: 'status',
    userId: 'userId',
    spaceId: 'spaceId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map