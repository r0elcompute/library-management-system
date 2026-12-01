import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BorrowRequestModel = runtime.Types.Result.DefaultSelection<Prisma.$BorrowRequestPayload>;
export type AggregateBorrowRequest = {
    _count: BorrowRequestCountAggregateOutputType | null;
    _avg: BorrowRequestAvgAggregateOutputType | null;
    _sum: BorrowRequestSumAggregateOutputType | null;
    _min: BorrowRequestMinAggregateOutputType | null;
    _max: BorrowRequestMaxAggregateOutputType | null;
};
export type BorrowRequestAvgAggregateOutputType = {
    fineAmount: number | null;
};
export type BorrowRequestSumAggregateOutputType = {
    fineAmount: number | null;
};
export type BorrowRequestMinAggregateOutputType = {
    id: string | null;
    status: $Enums.BorrowStatus | null;
    dueDate: Date | null;
    returnedAt: Date | null;
    fineAmount: number | null;
    userId: string | null;
    bookId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BorrowRequestMaxAggregateOutputType = {
    id: string | null;
    status: $Enums.BorrowStatus | null;
    dueDate: Date | null;
    returnedAt: Date | null;
    fineAmount: number | null;
    userId: string | null;
    bookId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BorrowRequestCountAggregateOutputType = {
    id: number;
    status: number;
    dueDate: number;
    returnedAt: number;
    fineAmount: number;
    userId: number;
    bookId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type BorrowRequestAvgAggregateInputType = {
    fineAmount?: true;
};
export type BorrowRequestSumAggregateInputType = {
    fineAmount?: true;
};
export type BorrowRequestMinAggregateInputType = {
    id?: true;
    status?: true;
    dueDate?: true;
    returnedAt?: true;
    fineAmount?: true;
    userId?: true;
    bookId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BorrowRequestMaxAggregateInputType = {
    id?: true;
    status?: true;
    dueDate?: true;
    returnedAt?: true;
    fineAmount?: true;
    userId?: true;
    bookId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BorrowRequestCountAggregateInputType = {
    id?: true;
    status?: true;
    dueDate?: true;
    returnedAt?: true;
    fineAmount?: true;
    userId?: true;
    bookId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type BorrowRequestAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BorrowRequestWhereInput;
    orderBy?: Prisma.BorrowRequestOrderByWithRelationInput | Prisma.BorrowRequestOrderByWithRelationInput[];
    cursor?: Prisma.BorrowRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BorrowRequestCountAggregateInputType;
    _avg?: BorrowRequestAvgAggregateInputType;
    _sum?: BorrowRequestSumAggregateInputType;
    _min?: BorrowRequestMinAggregateInputType;
    _max?: BorrowRequestMaxAggregateInputType;
};
export type GetBorrowRequestAggregateType<T extends BorrowRequestAggregateArgs> = {
    [P in keyof T & keyof AggregateBorrowRequest]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBorrowRequest[P]> : Prisma.GetScalarType<T[P], AggregateBorrowRequest[P]>;
};
export type BorrowRequestGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BorrowRequestWhereInput;
    orderBy?: Prisma.BorrowRequestOrderByWithAggregationInput | Prisma.BorrowRequestOrderByWithAggregationInput[];
    by: Prisma.BorrowRequestScalarFieldEnum[] | Prisma.BorrowRequestScalarFieldEnum;
    having?: Prisma.BorrowRequestScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BorrowRequestCountAggregateInputType | true;
    _avg?: BorrowRequestAvgAggregateInputType;
    _sum?: BorrowRequestSumAggregateInputType;
    _min?: BorrowRequestMinAggregateInputType;
    _max?: BorrowRequestMaxAggregateInputType;
};
export type BorrowRequestGroupByOutputType = {
    id: string;
    status: $Enums.BorrowStatus;
    dueDate: Date;
    returnedAt: Date | null;
    fineAmount: number;
    userId: string;
    bookId: string;
    createdAt: Date;
    updatedAt: Date;
    _count: BorrowRequestCountAggregateOutputType | null;
    _avg: BorrowRequestAvgAggregateOutputType | null;
    _sum: BorrowRequestSumAggregateOutputType | null;
    _min: BorrowRequestMinAggregateOutputType | null;
    _max: BorrowRequestMaxAggregateOutputType | null;
};
export type GetBorrowRequestGroupByPayload<T extends BorrowRequestGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BorrowRequestGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BorrowRequestGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BorrowRequestGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BorrowRequestGroupByOutputType[P]>;
}>>;
export type BorrowRequestWhereInput = {
    AND?: Prisma.BorrowRequestWhereInput | Prisma.BorrowRequestWhereInput[];
    OR?: Prisma.BorrowRequestWhereInput[];
    NOT?: Prisma.BorrowRequestWhereInput | Prisma.BorrowRequestWhereInput[];
    id?: Prisma.UuidFilter<"BorrowRequest"> | string;
    status?: Prisma.EnumBorrowStatusFilter<"BorrowRequest"> | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    returnedAt?: Prisma.DateTimeNullableFilter<"BorrowRequest"> | Date | string | null;
    fineAmount?: Prisma.FloatFilter<"BorrowRequest"> | number;
    userId?: Prisma.UuidFilter<"BorrowRequest"> | string;
    bookId?: Prisma.UuidFilter<"BorrowRequest"> | string;
    createdAt?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
};
export type BorrowRequestOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    returnedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    fineAmount?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    book?: Prisma.BookOrderByWithRelationInput;
};
export type BorrowRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.BorrowRequestWhereInput | Prisma.BorrowRequestWhereInput[];
    OR?: Prisma.BorrowRequestWhereInput[];
    NOT?: Prisma.BorrowRequestWhereInput | Prisma.BorrowRequestWhereInput[];
    status?: Prisma.EnumBorrowStatusFilter<"BorrowRequest"> | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    returnedAt?: Prisma.DateTimeNullableFilter<"BorrowRequest"> | Date | string | null;
    fineAmount?: Prisma.FloatFilter<"BorrowRequest"> | number;
    userId?: Prisma.UuidFilter<"BorrowRequest"> | string;
    bookId?: Prisma.UuidFilter<"BorrowRequest"> | string;
    createdAt?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
}, "id">;
export type BorrowRequestOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    returnedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    fineAmount?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.BorrowRequestCountOrderByAggregateInput;
    _avg?: Prisma.BorrowRequestAvgOrderByAggregateInput;
    _max?: Prisma.BorrowRequestMaxOrderByAggregateInput;
    _min?: Prisma.BorrowRequestMinOrderByAggregateInput;
    _sum?: Prisma.BorrowRequestSumOrderByAggregateInput;
};
export type BorrowRequestScalarWhereWithAggregatesInput = {
    AND?: Prisma.BorrowRequestScalarWhereWithAggregatesInput | Prisma.BorrowRequestScalarWhereWithAggregatesInput[];
    OR?: Prisma.BorrowRequestScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BorrowRequestScalarWhereWithAggregatesInput | Prisma.BorrowRequestScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"BorrowRequest"> | string;
    status?: Prisma.EnumBorrowStatusWithAggregatesFilter<"BorrowRequest"> | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeWithAggregatesFilter<"BorrowRequest"> | Date | string;
    returnedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"BorrowRequest"> | Date | string | null;
    fineAmount?: Prisma.FloatWithAggregatesFilter<"BorrowRequest"> | number;
    userId?: Prisma.UuidWithAggregatesFilter<"BorrowRequest"> | string;
    bookId?: Prisma.UuidWithAggregatesFilter<"BorrowRequest"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"BorrowRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"BorrowRequest"> | Date | string;
};
export type BorrowRequestCreateInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutBorrowRequestsInput;
    book: Prisma.BookCreateNestedOneWithoutBorrowRequestsInput;
};
export type BorrowRequestUncheckedCreateInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    userId: string;
    bookId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BorrowRequestUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutBorrowRequestsNestedInput;
    book?: Prisma.BookUpdateOneRequiredWithoutBorrowRequestsNestedInput;
};
export type BorrowRequestUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BorrowRequestCreateManyInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    userId: string;
    bookId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BorrowRequestUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BorrowRequestUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BorrowRequestListRelationFilter = {
    every?: Prisma.BorrowRequestWhereInput;
    some?: Prisma.BorrowRequestWhereInput;
    none?: Prisma.BorrowRequestWhereInput;
};
export type BorrowRequestOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BorrowRequestCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    returnedAt?: Prisma.SortOrder;
    fineAmount?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BorrowRequestAvgOrderByAggregateInput = {
    fineAmount?: Prisma.SortOrder;
};
export type BorrowRequestMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    returnedAt?: Prisma.SortOrder;
    fineAmount?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BorrowRequestMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    returnedAt?: Prisma.SortOrder;
    fineAmount?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BorrowRequestSumOrderByAggregateInput = {
    fineAmount?: Prisma.SortOrder;
};
export type BorrowRequestCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutUserInput, Prisma.BorrowRequestUncheckedCreateWithoutUserInput> | Prisma.BorrowRequestCreateWithoutUserInput[] | Prisma.BorrowRequestUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutUserInput | Prisma.BorrowRequestCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.BorrowRequestCreateManyUserInputEnvelope;
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
};
export type BorrowRequestUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutUserInput, Prisma.BorrowRequestUncheckedCreateWithoutUserInput> | Prisma.BorrowRequestCreateWithoutUserInput[] | Prisma.BorrowRequestUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutUserInput | Prisma.BorrowRequestCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.BorrowRequestCreateManyUserInputEnvelope;
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
};
export type BorrowRequestUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutUserInput, Prisma.BorrowRequestUncheckedCreateWithoutUserInput> | Prisma.BorrowRequestCreateWithoutUserInput[] | Prisma.BorrowRequestUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutUserInput | Prisma.BorrowRequestCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.BorrowRequestUpsertWithWhereUniqueWithoutUserInput | Prisma.BorrowRequestUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.BorrowRequestCreateManyUserInputEnvelope;
    set?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    disconnect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    delete?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    update?: Prisma.BorrowRequestUpdateWithWhereUniqueWithoutUserInput | Prisma.BorrowRequestUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.BorrowRequestUpdateManyWithWhereWithoutUserInput | Prisma.BorrowRequestUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.BorrowRequestScalarWhereInput | Prisma.BorrowRequestScalarWhereInput[];
};
export type BorrowRequestUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutUserInput, Prisma.BorrowRequestUncheckedCreateWithoutUserInput> | Prisma.BorrowRequestCreateWithoutUserInput[] | Prisma.BorrowRequestUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutUserInput | Prisma.BorrowRequestCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.BorrowRequestUpsertWithWhereUniqueWithoutUserInput | Prisma.BorrowRequestUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.BorrowRequestCreateManyUserInputEnvelope;
    set?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    disconnect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    delete?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    update?: Prisma.BorrowRequestUpdateWithWhereUniqueWithoutUserInput | Prisma.BorrowRequestUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.BorrowRequestUpdateManyWithWhereWithoutUserInput | Prisma.BorrowRequestUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.BorrowRequestScalarWhereInput | Prisma.BorrowRequestScalarWhereInput[];
};
export type BorrowRequestCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutBookInput, Prisma.BorrowRequestUncheckedCreateWithoutBookInput> | Prisma.BorrowRequestCreateWithoutBookInput[] | Prisma.BorrowRequestUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutBookInput | Prisma.BorrowRequestCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.BorrowRequestCreateManyBookInputEnvelope;
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
};
export type BorrowRequestUncheckedCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutBookInput, Prisma.BorrowRequestUncheckedCreateWithoutBookInput> | Prisma.BorrowRequestCreateWithoutBookInput[] | Prisma.BorrowRequestUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutBookInput | Prisma.BorrowRequestCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.BorrowRequestCreateManyBookInputEnvelope;
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
};
export type BorrowRequestUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutBookInput, Prisma.BorrowRequestUncheckedCreateWithoutBookInput> | Prisma.BorrowRequestCreateWithoutBookInput[] | Prisma.BorrowRequestUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutBookInput | Prisma.BorrowRequestCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.BorrowRequestUpsertWithWhereUniqueWithoutBookInput | Prisma.BorrowRequestUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.BorrowRequestCreateManyBookInputEnvelope;
    set?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    disconnect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    delete?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    update?: Prisma.BorrowRequestUpdateWithWhereUniqueWithoutBookInput | Prisma.BorrowRequestUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.BorrowRequestUpdateManyWithWhereWithoutBookInput | Prisma.BorrowRequestUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.BorrowRequestScalarWhereInput | Prisma.BorrowRequestScalarWhereInput[];
};
export type BorrowRequestUncheckedUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.BorrowRequestCreateWithoutBookInput, Prisma.BorrowRequestUncheckedCreateWithoutBookInput> | Prisma.BorrowRequestCreateWithoutBookInput[] | Prisma.BorrowRequestUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.BorrowRequestCreateOrConnectWithoutBookInput | Prisma.BorrowRequestCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.BorrowRequestUpsertWithWhereUniqueWithoutBookInput | Prisma.BorrowRequestUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.BorrowRequestCreateManyBookInputEnvelope;
    set?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    disconnect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    delete?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    connect?: Prisma.BorrowRequestWhereUniqueInput | Prisma.BorrowRequestWhereUniqueInput[];
    update?: Prisma.BorrowRequestUpdateWithWhereUniqueWithoutBookInput | Prisma.BorrowRequestUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.BorrowRequestUpdateManyWithWhereWithoutBookInput | Prisma.BorrowRequestUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.BorrowRequestScalarWhereInput | Prisma.BorrowRequestScalarWhereInput[];
};
export type EnumBorrowStatusFieldUpdateOperationsInput = {
    set?: $Enums.BorrowStatus;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type BorrowRequestCreateWithoutUserInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    book: Prisma.BookCreateNestedOneWithoutBorrowRequestsInput;
};
export type BorrowRequestUncheckedCreateWithoutUserInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    bookId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BorrowRequestCreateOrConnectWithoutUserInput = {
    where: Prisma.BorrowRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.BorrowRequestCreateWithoutUserInput, Prisma.BorrowRequestUncheckedCreateWithoutUserInput>;
};
export type BorrowRequestCreateManyUserInputEnvelope = {
    data: Prisma.BorrowRequestCreateManyUserInput | Prisma.BorrowRequestCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type BorrowRequestUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.BorrowRequestWhereUniqueInput;
    update: Prisma.XOR<Prisma.BorrowRequestUpdateWithoutUserInput, Prisma.BorrowRequestUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.BorrowRequestCreateWithoutUserInput, Prisma.BorrowRequestUncheckedCreateWithoutUserInput>;
};
export type BorrowRequestUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.BorrowRequestWhereUniqueInput;
    data: Prisma.XOR<Prisma.BorrowRequestUpdateWithoutUserInput, Prisma.BorrowRequestUncheckedUpdateWithoutUserInput>;
};
export type BorrowRequestUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.BorrowRequestScalarWhereInput;
    data: Prisma.XOR<Prisma.BorrowRequestUpdateManyMutationInput, Prisma.BorrowRequestUncheckedUpdateManyWithoutUserInput>;
};
export type BorrowRequestScalarWhereInput = {
    AND?: Prisma.BorrowRequestScalarWhereInput | Prisma.BorrowRequestScalarWhereInput[];
    OR?: Prisma.BorrowRequestScalarWhereInput[];
    NOT?: Prisma.BorrowRequestScalarWhereInput | Prisma.BorrowRequestScalarWhereInput[];
    id?: Prisma.UuidFilter<"BorrowRequest"> | string;
    status?: Prisma.EnumBorrowStatusFilter<"BorrowRequest"> | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    returnedAt?: Prisma.DateTimeNullableFilter<"BorrowRequest"> | Date | string | null;
    fineAmount?: Prisma.FloatFilter<"BorrowRequest"> | number;
    userId?: Prisma.UuidFilter<"BorrowRequest"> | string;
    bookId?: Prisma.UuidFilter<"BorrowRequest"> | string;
    createdAt?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BorrowRequest"> | Date | string;
};
export type BorrowRequestCreateWithoutBookInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutBorrowRequestsInput;
};
export type BorrowRequestUncheckedCreateWithoutBookInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    userId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BorrowRequestCreateOrConnectWithoutBookInput = {
    where: Prisma.BorrowRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.BorrowRequestCreateWithoutBookInput, Prisma.BorrowRequestUncheckedCreateWithoutBookInput>;
};
export type BorrowRequestCreateManyBookInputEnvelope = {
    data: Prisma.BorrowRequestCreateManyBookInput | Prisma.BorrowRequestCreateManyBookInput[];
    skipDuplicates?: boolean;
};
export type BorrowRequestUpsertWithWhereUniqueWithoutBookInput = {
    where: Prisma.BorrowRequestWhereUniqueInput;
    update: Prisma.XOR<Prisma.BorrowRequestUpdateWithoutBookInput, Prisma.BorrowRequestUncheckedUpdateWithoutBookInput>;
    create: Prisma.XOR<Prisma.BorrowRequestCreateWithoutBookInput, Prisma.BorrowRequestUncheckedCreateWithoutBookInput>;
};
export type BorrowRequestUpdateWithWhereUniqueWithoutBookInput = {
    where: Prisma.BorrowRequestWhereUniqueInput;
    data: Prisma.XOR<Prisma.BorrowRequestUpdateWithoutBookInput, Prisma.BorrowRequestUncheckedUpdateWithoutBookInput>;
};
export type BorrowRequestUpdateManyWithWhereWithoutBookInput = {
    where: Prisma.BorrowRequestScalarWhereInput;
    data: Prisma.XOR<Prisma.BorrowRequestUpdateManyMutationInput, Prisma.BorrowRequestUncheckedUpdateManyWithoutBookInput>;
};
export type BorrowRequestCreateManyUserInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    bookId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BorrowRequestUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    book?: Prisma.BookUpdateOneRequiredWithoutBorrowRequestsNestedInput;
};
export type BorrowRequestUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BorrowRequestUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BorrowRequestCreateManyBookInput = {
    id?: string;
    status?: $Enums.BorrowStatus;
    dueDate: Date | string;
    returnedAt?: Date | string | null;
    fineAmount?: number;
    userId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BorrowRequestUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutBorrowRequestsNestedInput;
};
export type BorrowRequestUncheckedUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BorrowRequestUncheckedUpdateManyWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumBorrowStatusFieldUpdateOperationsInput | $Enums.BorrowStatus;
    dueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    returnedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fineAmount?: Prisma.FloatFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BorrowRequestSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    dueDate?: boolean;
    returnedAt?: boolean;
    fineAmount?: boolean;
    userId?: boolean;
    bookId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["borrowRequest"]>;
export type BorrowRequestSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    dueDate?: boolean;
    returnedAt?: boolean;
    fineAmount?: boolean;
    userId?: boolean;
    bookId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["borrowRequest"]>;
export type BorrowRequestSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    dueDate?: boolean;
    returnedAt?: boolean;
    fineAmount?: boolean;
    userId?: boolean;
    bookId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["borrowRequest"]>;
export type BorrowRequestSelectScalar = {
    id?: boolean;
    status?: boolean;
    dueDate?: boolean;
    returnedAt?: boolean;
    fineAmount?: boolean;
    userId?: boolean;
    bookId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type BorrowRequestOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "status" | "dueDate" | "returnedAt" | "fineAmount" | "userId" | "bookId" | "createdAt" | "updatedAt", ExtArgs["result"]["borrowRequest"]>;
export type BorrowRequestInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type BorrowRequestIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type BorrowRequestIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type $BorrowRequestPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BorrowRequest";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        book: Prisma.$BookPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        status: $Enums.BorrowStatus;
        dueDate: Date;
        returnedAt: Date | null;
        fineAmount: number;
        userId: string;
        bookId: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["borrowRequest"]>;
    composites: {};
};
export type BorrowRequestGetPayload<S extends boolean | null | undefined | BorrowRequestDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload, S>;
export type BorrowRequestCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BorrowRequestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BorrowRequestCountAggregateInputType | true;
};
export interface BorrowRequestDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BorrowRequest'];
        meta: {
            name: 'BorrowRequest';
        };
    };
    findUnique<T extends BorrowRequestFindUniqueArgs>(args: Prisma.SelectSubset<T, BorrowRequestFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BorrowRequestFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BorrowRequestFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BorrowRequestFindFirstArgs>(args?: Prisma.SelectSubset<T, BorrowRequestFindFirstArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BorrowRequestFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BorrowRequestFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BorrowRequestFindManyArgs>(args?: Prisma.SelectSubset<T, BorrowRequestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BorrowRequestCreateArgs>(args: Prisma.SelectSubset<T, BorrowRequestCreateArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BorrowRequestCreateManyArgs>(args?: Prisma.SelectSubset<T, BorrowRequestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BorrowRequestCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BorrowRequestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BorrowRequestDeleteArgs>(args: Prisma.SelectSubset<T, BorrowRequestDeleteArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BorrowRequestUpdateArgs>(args: Prisma.SelectSubset<T, BorrowRequestUpdateArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BorrowRequestDeleteManyArgs>(args?: Prisma.SelectSubset<T, BorrowRequestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BorrowRequestUpdateManyArgs>(args: Prisma.SelectSubset<T, BorrowRequestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BorrowRequestUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BorrowRequestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BorrowRequestUpsertArgs>(args: Prisma.SelectSubset<T, BorrowRequestUpsertArgs<ExtArgs>>): Prisma.Prisma__BorrowRequestClient<runtime.Types.Result.GetResult<Prisma.$BorrowRequestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BorrowRequestCountArgs>(args?: Prisma.Subset<T, BorrowRequestCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BorrowRequestCountAggregateOutputType> : number>;
    aggregate<T extends BorrowRequestAggregateArgs>(args: Prisma.Subset<T, BorrowRequestAggregateArgs>): Prisma.PrismaPromise<GetBorrowRequestAggregateType<T>>;
    groupBy<T extends BorrowRequestGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BorrowRequestGroupByArgs['orderBy'];
    } : {
        orderBy?: BorrowRequestGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BorrowRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBorrowRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BorrowRequestFieldRefs;
}
export interface Prisma__BorrowRequestClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    book<T extends Prisma.BookDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BookDefaultArgs<ExtArgs>>): Prisma.Prisma__BookClient<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BorrowRequestFieldRefs {
    readonly id: Prisma.FieldRef<"BorrowRequest", 'String'>;
    readonly status: Prisma.FieldRef<"BorrowRequest", 'BorrowStatus'>;
    readonly dueDate: Prisma.FieldRef<"BorrowRequest", 'DateTime'>;
    readonly returnedAt: Prisma.FieldRef<"BorrowRequest", 'DateTime'>;
    readonly fineAmount: Prisma.FieldRef<"BorrowRequest", 'Float'>;
    readonly userId: Prisma.FieldRef<"BorrowRequest", 'String'>;
    readonly bookId: Prisma.FieldRef<"BorrowRequest", 'String'>;
    readonly createdAt: Prisma.FieldRef<"BorrowRequest", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"BorrowRequest", 'DateTime'>;
}
export type BorrowRequestFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    where: Prisma.BorrowRequestWhereUniqueInput;
};
export type BorrowRequestFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    where: Prisma.BorrowRequestWhereUniqueInput;
};
export type BorrowRequestFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    where?: Prisma.BorrowRequestWhereInput;
    orderBy?: Prisma.BorrowRequestOrderByWithRelationInput | Prisma.BorrowRequestOrderByWithRelationInput[];
    cursor?: Prisma.BorrowRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BorrowRequestScalarFieldEnum | Prisma.BorrowRequestScalarFieldEnum[];
};
export type BorrowRequestFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    where?: Prisma.BorrowRequestWhereInput;
    orderBy?: Prisma.BorrowRequestOrderByWithRelationInput | Prisma.BorrowRequestOrderByWithRelationInput[];
    cursor?: Prisma.BorrowRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BorrowRequestScalarFieldEnum | Prisma.BorrowRequestScalarFieldEnum[];
};
export type BorrowRequestFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    where?: Prisma.BorrowRequestWhereInput;
    orderBy?: Prisma.BorrowRequestOrderByWithRelationInput | Prisma.BorrowRequestOrderByWithRelationInput[];
    cursor?: Prisma.BorrowRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BorrowRequestScalarFieldEnum | Prisma.BorrowRequestScalarFieldEnum[];
};
export type BorrowRequestCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BorrowRequestCreateInput, Prisma.BorrowRequestUncheckedCreateInput>;
};
export type BorrowRequestCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BorrowRequestCreateManyInput | Prisma.BorrowRequestCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BorrowRequestCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    data: Prisma.BorrowRequestCreateManyInput | Prisma.BorrowRequestCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BorrowRequestIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BorrowRequestUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BorrowRequestUpdateInput, Prisma.BorrowRequestUncheckedUpdateInput>;
    where: Prisma.BorrowRequestWhereUniqueInput;
};
export type BorrowRequestUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BorrowRequestUpdateManyMutationInput, Prisma.BorrowRequestUncheckedUpdateManyInput>;
    where?: Prisma.BorrowRequestWhereInput;
    limit?: number;
};
export type BorrowRequestUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BorrowRequestUpdateManyMutationInput, Prisma.BorrowRequestUncheckedUpdateManyInput>;
    where?: Prisma.BorrowRequestWhereInput;
    limit?: number;
    include?: Prisma.BorrowRequestIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BorrowRequestUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    where: Prisma.BorrowRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.BorrowRequestCreateInput, Prisma.BorrowRequestUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BorrowRequestUpdateInput, Prisma.BorrowRequestUncheckedUpdateInput>;
};
export type BorrowRequestDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
    where: Prisma.BorrowRequestWhereUniqueInput;
};
export type BorrowRequestDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BorrowRequestWhereInput;
    limit?: number;
};
export type BorrowRequestDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BorrowRequestSelect<ExtArgs> | null;
    omit?: Prisma.BorrowRequestOmit<ExtArgs> | null;
    include?: Prisma.BorrowRequestInclude<ExtArgs> | null;
};
