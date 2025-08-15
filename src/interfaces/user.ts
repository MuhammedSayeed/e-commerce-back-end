import { Prisma } from "@prisma/client";

export interface IUser extends Prisma.UserGetPayload<{
    select: {
        id: true;
        name: true;
        email: true;
        phone: true;
    };
}> { }