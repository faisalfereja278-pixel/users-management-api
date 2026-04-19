import prisma from "../models/prisma.js";
import { hashPassword } from "../utils/passwords.js";

const userSelect = {
    id: true,
    email: true,
    name: true,
    createdAt: true,
    updatedAt: true,
};

const getAllUsers = async ({ page = 1, limit = 10 } = {}) => {
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const [usersList, total] = await Promise.all([
        prisma.user.findMany({ select: userSelect, skip, take: limitNum }),
        prisma.user.count(),
    ]);

    return {
        data: usersList,
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
    };
};

const getUserById = async (id) => {
    const user = await prisma.user.findUnique({ where: { id }, select: userSelect });
    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }
    return { data: user };
};

const createUser = async (userData) => {
    const createdUser = await prisma.user.create({
        data: {
            email: userData.email,
            name: userData.name,
            password: await hashPassword(userData.password),
        },
        select: userSelect,
    });
    return { data: createdUser };
};

const updateUser = async (id, userData) => {
    const updatedUser = await prisma.user.update({
        where: { id },
        data: {
            ...(userData.email && { email: userData.email }),
            ...(userData.name && { name: userData.name }),
        },
        select: userSelect,
    });
    return { data: updatedUser };
};

const deleteUser = async (id) => {
    return prisma.user.delete({ where: { id } });
};

export { getAllUsers, getUserById, createUser, updateUser, deleteUser };
