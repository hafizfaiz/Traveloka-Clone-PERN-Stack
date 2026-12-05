import * as User from "../models/userModel.js";
import bcrypt from "bcrypt";

export async function getUsers(req, res, next) {
    try {
        const users = await User.getUsers();
        res.json(users);
    } catch (error) {
        next(error);
    }
}

export async function createUser(req, res, next) {
    try {
        const normalizedEmail = email?.trim().toLowerCase();
        const hashedPassword = await bcrypt.hash(password, 12);
        const { name, email, password, phone } = req.body;
        const newUser = await User.createUser(
            name,
            email,
            hashedPassword,
            phone
        );
        if (!name) {
            return res.status(400).json({
                message: "Nama wajib diisi"
            });
        }
        if (!email) {
            return res.status(400).json({
                message: "Email wajib diisi"
            });
        }
        if (!hashedPassword) {
            return res.status(400).json({
                message: "Password wajib diisi"
            });
        }
        if (!phone) {
            return res.status(400).json({
                message: "Nomor telepon wajib diisi"
            });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Format email tidak valid"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password minimal 8 karakter"
            });
        }

        if (!name?.trim()) {
            return res.status(400).json({
                message: "Nama wajib diisi"
            });
        }
        res.status(201).json(newUser);
    } catch (error) {
        next(error);
    }
}