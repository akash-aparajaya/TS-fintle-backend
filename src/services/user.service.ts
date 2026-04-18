import { prisma } from "../config/db";

export const getAllUsers = async () => {
    return prisma.users.findMany();
};

export const getSelectedUser = async (userId: string) => {
    return prisma.users.findUnique({
        where: { id: userId },
        select:{"email": true, "name": true}
    });
}
