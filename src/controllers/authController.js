import prisma from '../config/postgres.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const login = async (req, res) => {

    const { email, password } = req.body;

    const user =
        await prisma.user.findUnique({
            where: { email }
        });

    if (!user)
        return res.status(401).json({
            message: 'Credenciais inválidas'
        });

    const valid =
        await bcrypt.compare(
            password,
            user.password
        );

    if (!valid)
        return res.status(401).json({
            message: 'Credenciais inválidas'
        });

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1h'
        }
    );

    res.json({ token });
};