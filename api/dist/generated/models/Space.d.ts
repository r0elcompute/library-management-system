import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SpaceModel = runtime.Types.Result.DefaultSelection<Prisma.$SpacePayload>;
export type AggregateSpace = {
    _count: SpaceCountAggregateOutputType | null;
    _avg: SpaceAvgAggregateOutputType | null;
    _sum: SpaceSumAggregateOutputType | null;
    _min: SpaceMinAggregateOutputType | null;
    _max: SpaceMaxAggregateOutputType | null;
};
export type SpaceAvgAggregateOutputType = {
    capacity: number | null;
};
export type SpaceSumAggregateOutputType = {
    capacity: number | null;
};
export type SpaceMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    capacity: number | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SpaceMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    capacity: number | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SpaceCountAggregateOutputType = {
    id: number;
    name: number;
    description: number;
    capacity: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SpaceAvgAggregateInputType = {
    capacity?: true;
};
export type SpaceSumAggregateInputType = {
    capacity?: true;
};
export type SpaceMinAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    capacity?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SpaceMaxAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    capacity?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SpaceCountAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    capacity?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SpaceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SpaceWhereInput;
    orderBy?: Prisma.SpaceOrderByWithRelationInput | Prisma.SpaceOrderByWithRelationInput[];
    cursor?: Prisma.SpaceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SpaceCountAggregateInputType;
    _avg?: SpaceAvgAggregateInputType;
    _sum?: SpaceSumAggregateInputType;
    _min?: SpaceMinAggregateInputType;
    _max?: SpaceMaxAggregateInputType;
};
export type GetSpaceAggregateType<T extends SpaceAggregateArgs> = {
    [P in keyof T & keyof AggregateSpace]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSpace[P]> : Prisma.GetScalarType<T[P], AggregateSpace[P]>;
};
export type SpaceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SpaceWhereInput;
    orderBy?: Prisma.SpaceOrderByWithAggregationInput | Prisma.SpaceOrderByWithAggregationInput[];
    by: Prisma.SpaceScalarFieldEnum[] | Prisma.SpaceScalarFieldEnum;
    having?: Prisma.SpaceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SpaceCountAggregateInputType | true;
    _avg?: SpaceAvgAggregateInputType;
    _sum?: SpaceSumAggregateInputType;
    _min?: SpaceMinAggregateInputType;
    _max?: SpaceMaxAggregateInputType;
};
export type SpaceGroupByOutputType = {
    id: string;
    name: string;
    description: string | null;
    capacity: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: SpaceCountAggregateOutputType | null;
    _avg: SpaceAvgAggregateOutputType | null;
    _sum: SpaceSumAggregateOutputType | null;
    _min: SpaceMinAggregateOutputType | null;
    _max: SpaceMaxAggregateOutputType | null;
};
export type GetSpaceGroupByPayload<T extends SpaceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SpaceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SpaceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SpaceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SpaceGroupByOutputType[P]>;
}>>;
export type SpaceWhereInput = {
    AND?: Prisma.SpaceWhereInput | Prisma.SpaceWhereInput[];
    OR?: Prisma.SpaceWhereInput[];
    NOT?: Prisma.SpaceWhereInput | Prisma.SpaceWhereInput[];
    id?: Prisma.UuidFilter<"Space"> | string;
    name?: Prisma.StringFilter<"Space"> | string;
    description?: Prisma.StringNullableFilter<"Space"> | string | null;
    capacity?: Prisma.IntFilter<"Space"> | number;
    isActive?: Prisma.BoolFilter<"Space"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Space"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Space"> | Date | string;
    bookings?: Prisma.BookingListRelationFilter;
};
export type SpaceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    bookings?: Prisma.BookingOrderByRelationAggregateInput;
};
export type SpaceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    AND?: Prisma.SpaceWhereInput | Prisma.SpaceWhereInput[];
    OR?: Prisma.SpaceWhereInput[];
    NOT?: Prisma.SpaceWhereInput | Prisma.SpaceWhereInput[];
    description?: Prisma.StringNullableFilter<"Space"> | string | null;
    capacity?: Prisma.IntFilter<"Space"> | number;
    isActive?: Prisma.BoolFilter<"Space"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Space"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Space"> | Date | string;
    bookings?: Prisma.BookingListRelationFilter;
}, "id" | "name">;
export type SpaceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SpaceCountOrderByAggregateInput;
    _avg?: Prisma.SpaceAvgOrderByAggregateInput;
    _max?: Prisma.SpaceMaxOrderByAggregateInput;
    _min?: Prisma.SpaceMinOrderByAggregateInput;
    _sum?: Prisma.SpaceSumOrderByAggregateInput;
};
export type SpaceScalarWhereWithAggregatesInput = {
    AND?: Prisma.SpaceScalarWhereWithAggregatesInput | Prisma.SpaceScalarWhereWithAggregatesInput[];
    OR?: Prisma.SpaceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SpaceScalarWhereWithAggregatesInput | Prisma.SpaceScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Space"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Space"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Space"> | string | null;
    capacity?: Prisma.IntWithAggregatesFilter<"Space"> | number;
    isActive?: Prisma.BoolWithAggregatesFilter<"Space"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Space"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Space"> | Date | string;
};
export type SpaceCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    capacity?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    bookings?: Prisma.BookingCreateNestedManyWithoutSpaceInput;
};
export type SpaceUncheckedCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    capacity?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    bookings?: Prisma.BookingUncheckedCreateNestedManyWithoutSpaceInput;
};
export type SpaceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    bookings?: Prisma.BookingUpdateManyWithoutSpaceNestedInput;
};
export type SpaceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    bookings?: Prisma.BookingUncheckedUpdateManyWithoutSpaceNestedInput;
};
export type SpaceCreateManyInput = {
    id?: string;
    name: string;
    description?: string | null;
    capacity?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SpaceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SpaceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SpaceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SpaceAvgOrderByAggregateInput = {
    capacity?: Prisma.SortOrder;
};
export type SpaceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SpaceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SpaceSumOrderByAggregateInput = {
    capacity?: Prisma.SortOrder;
};
export type SpaceScalarRelationFilter = {
    is?: Prisma.SpaceWhereInput;
    isNot?: Prisma.SpaceWhereInput;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type SpaceCreateNestedOneWithoutBookingsInput = {
    create?: Prisma.XOR<Prisma.SpaceCreateWithoutBookingsInput, Prisma.SpaceUncheckedCreateWithoutBookingsInput>;
    connectOrCreate?: Prisma.SpaceCreateOrConnectWithoutBookingsInput;
    connect?: Prisma.SpaceWhereUniqueInput;
};
export type SpaceUpdateOneRequiredWithoutBookingsNestedInput = {
    create?: Prisma.XOR<Prisma.SpaceCreateWithoutBookingsInput, Prisma.SpaceUncheckedCreateWithoutBookingsInput>;
    connectOrCreate?: Prisma.SpaceCreateOrConnectWithoutBookingsInput;
    upsert?: Prisma.SpaceUpsertWithoutBookingsInput;
    connect?: Prisma.SpaceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SpaceUpdateToOneWithWhereWithoutBookingsInput, Prisma.SpaceUpdateWithoutBookingsInput>, Prisma.SpaceUncheckedUpdateWithoutBookingsInput>;
};
export type SpaceCreateWithoutBookingsInput = {
    id?: string;
    name: string;
    description?: string | null;
    capacity?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SpaceUncheckedCreateWithoutBookingsInput = {
    id?: string;
    name: string;
    description?: string | null;
    capacity?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SpaceCreateOrConnectWithoutBookingsInput = {
    where: Prisma.SpaceWhereUniqueInput;
    create: Prisma.XOR<Prisma.SpaceCreateWithoutBookingsInput, Prisma.SpaceUncheckedCreateWithoutBookingsInput>;
};
export type SpaceUpsertWithoutBookingsInput = {
    update: Prisma.XOR<Prisma.SpaceUpdateWithoutBookingsInput, Prisma.SpaceUncheckedUpdateWithoutBookingsInput>;
    create: Prisma.XOR<Prisma.SpaceCreateWithoutBookingsInput, Prisma.SpaceUncheckedCreateWithoutBookingsInput>;
    where?: Prisma.SpaceWhereInput;
};
export type SpaceUpdateToOneWithWhereWithoutBookingsInput = {
    where?: Prisma.SpaceWhereInput;
    data: Prisma.XOR<Prisma.SpaceUpdateWithoutBookingsInput, Prisma.SpaceUncheckedUpdateWithoutBookingsInput>;
};
export type SpaceUpdateWithoutBookingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SpaceUncheckedUpdateWithoutBookingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SpaceCountOutputType = {
    bookings: number;
};
export type SpaceCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    bookings?: boolean | SpaceCountOutputTypeCountBookingsArgs;
};
export type SpaceCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceCountOutputTypeSelect<ExtArgs> | null;
};
export type SpaceCountOutputTypeCountBookingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookingWhereInput;
};
export type SpaceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    capacity?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    bookings?: boolean | Prisma.Space$bookingsArgs<ExtArgs>;
    _count?: boolean | Prisma.SpaceCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["space"]>;
export type SpaceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    capacity?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["space"]>;
export type SpaceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    capacity?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["space"]>;
export type SpaceSelectScalar = {
    id?: boolean;
    name?: boolean;
    description?: boolean;
    capacity?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SpaceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "description" | "capacity" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["space"]>;
export type SpaceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    bookings?: boolean | Prisma.Space$bookingsArgs<ExtArgs>;
    _count?: boolean | Prisma.SpaceCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SpaceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type SpaceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $SpacePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Space";
    objects: {
        bookings: Prisma.$BookingPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        description: string | null;
        capacity: number;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["space"]>;
    composites: {};
};
export type SpaceGetPayload<S extends boolean | null | undefined | SpaceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SpacePayload, S>;
export type SpaceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SpaceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SpaceCountAggregateInputType | true;
};
export interface SpaceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Space'];
        meta: {
            name: 'Space';
        };
    };
    findUnique<T extends SpaceFindUniqueArgs>(args: Prisma.SelectSubset<T, SpaceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SpaceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SpaceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SpaceFindFirstArgs>(args?: Prisma.SelectSubset<T, SpaceFindFirstArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SpaceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SpaceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SpaceFindManyArgs>(args?: Prisma.SelectSubset<T, SpaceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SpaceCreateArgs>(args: Prisma.SelectSubset<T, SpaceCreateArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SpaceCreateManyArgs>(args?: Prisma.SelectSubset<T, SpaceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SpaceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SpaceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SpaceDeleteArgs>(args: Prisma.SelectSubset<T, SpaceDeleteArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SpaceUpdateArgs>(args: Prisma.SelectSubset<T, SpaceUpdateArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SpaceDeleteManyArgs>(args?: Prisma.SelectSubset<T, SpaceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SpaceUpdateManyArgs>(args: Prisma.SelectSubset<T, SpaceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SpaceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SpaceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SpaceUpsertArgs>(args: Prisma.SelectSubset<T, SpaceUpsertArgs<ExtArgs>>): Prisma.Prisma__SpaceClient<runtime.Types.Result.GetResult<Prisma.$SpacePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SpaceCountArgs>(args?: Prisma.Subset<T, SpaceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SpaceCountAggregateOutputType> : number>;
    aggregate<T extends SpaceAggregateArgs>(args: Prisma.Subset<T, SpaceAggregateArgs>): Prisma.PrismaPromise<GetSpaceAggregateType<T>>;
    groupBy<T extends SpaceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SpaceGroupByArgs['orderBy'];
    } : {
        orderBy?: SpaceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SpaceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSpaceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SpaceFieldRefs;
}
export interface Prisma__SpaceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    bookings<T extends Prisma.Space$bookingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Space$bookingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SpaceFieldRefs {
    readonly id: Prisma.FieldRef<"Space", 'String'>;
    readonly name: Prisma.FieldRef<"Space", 'String'>;
    readonly description: Prisma.FieldRef<"Space", 'String'>;
    readonly capacity: Prisma.FieldRef<"Space", 'Int'>;
    readonly isActive: Prisma.FieldRef<"Space", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Space", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Space", 'DateTime'>;
}
export type SpaceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    where: Prisma.SpaceWhereUniqueInput;
};
export type SpaceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    where: Prisma.SpaceWhereUniqueInput;
};
export type SpaceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    where?: Prisma.SpaceWhereInput;
    orderBy?: Prisma.SpaceOrderByWithRelationInput | Prisma.SpaceOrderByWithRelationInput[];
    cursor?: Prisma.SpaceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SpaceScalarFieldEnum | Prisma.SpaceScalarFieldEnum[];
};
export type SpaceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    where?: Prisma.SpaceWhereInput;
    orderBy?: Prisma.SpaceOrderByWithRelationInput | Prisma.SpaceOrderByWithRelationInput[];
    cursor?: Prisma.SpaceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SpaceScalarFieldEnum | Prisma.SpaceScalarFieldEnum[];
};
export type SpaceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    where?: Prisma.SpaceWhereInput;
    orderBy?: Prisma.SpaceOrderByWithRelationInput | Prisma.SpaceOrderByWithRelationInput[];
    cursor?: Prisma.SpaceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SpaceScalarFieldEnum | Prisma.SpaceScalarFieldEnum[];
};
export type SpaceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SpaceCreateInput, Prisma.SpaceUncheckedCreateInput>;
};
export type SpaceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SpaceCreateManyInput | Prisma.SpaceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SpaceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    data: Prisma.SpaceCreateManyInput | Prisma.SpaceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SpaceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SpaceUpdateInput, Prisma.SpaceUncheckedUpdateInput>;
    where: Prisma.SpaceWhereUniqueInput;
};
export type SpaceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SpaceUpdateManyMutationInput, Prisma.SpaceUncheckedUpdateManyInput>;
    where?: Prisma.SpaceWhereInput;
    limit?: number;
};
export type SpaceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SpaceUpdateManyMutationInput, Prisma.SpaceUncheckedUpdateManyInput>;
    where?: Prisma.SpaceWhereInput;
    limit?: number;
};
export type SpaceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    where: Prisma.SpaceWhereUniqueInput;
    create: Prisma.XOR<Prisma.SpaceCreateInput, Prisma.SpaceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SpaceUpdateInput, Prisma.SpaceUncheckedUpdateInput>;
};
export type SpaceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
    where: Prisma.SpaceWhereUniqueInput;
};
export type SpaceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SpaceWhereInput;
    limit?: number;
};
export type Space$bookingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookingSelect<ExtArgs> | null;
    omit?: Prisma.BookingOmit<ExtArgs> | null;
    include?: Prisma.BookingInclude<ExtArgs> | null;
    where?: Prisma.BookingWhereInput;
    orderBy?: Prisma.BookingOrderByWithRelationInput | Prisma.BookingOrderByWithRelationInput[];
    cursor?: Prisma.BookingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookingScalarFieldEnum | Prisma.BookingScalarFieldEnum[];
};
export type SpaceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SpaceSelect<ExtArgs> | null;
    omit?: Prisma.SpaceOmit<ExtArgs> | null;
    include?: Prisma.SpaceInclude<ExtArgs> | null;
};
