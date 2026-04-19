import prisma from "../models/prisma.js";
import { comparePasswords, hashPassword } from "../utils/passwords.js";
import { generateToken } from "../utils/token.js";

const userSelect = {
    id: true,
    email: true,
    name: true,
    createdAt: true,
    updatedAt: true,
};

const register = async ({ email, name, password }) => {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        const error = new Error("Email is already in use");
        error.statusCode = 409;
        throw error;
    }

    const createdUser = await prisma.user.create({
        data: {
            email,
            name,
            password: await hashPassword(password),
        },
        select: userSelect,
    });

    const token = generateToken(createdUser.id);
    return { user: createdUser, token };
};

const login = async ({ email, password }) => {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const isPasswordValid = await comparePasswords(password, user.password);
    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const token = generateToken(user.id);
    return {
        user: { id: user.id, name: user.name, email: user.email },
        token,
    };
};

const getMe = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: userSelect,
    });

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return { data: user };
};

export { register, login, getMe };
