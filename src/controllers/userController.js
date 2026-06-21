import prisma from '../config/postgres.js';
import bcrypt from 'bcrypt';

export const createUser =
async (req, res) => {

    const hash =
        await bcrypt.hash(
            req.body.password,
            10
        );

    const user =
        await prisma.user.create({
            data: {
                ...req.body,
                password: hash
            }
        });

    res.status(201).json(user);
};