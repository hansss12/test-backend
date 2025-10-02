import { prisma } from "../config/prisma";
import jwt from "jsonwebtoken";
import * as bcrypt from "bcryptjs";
import type { Request, Response, NextFunction } from "express";
import { ok, fail } from "../utils/response";

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body as {
      username: string;
      password: string;
    };
    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) return fail(res, "Invalid credentials", 401);

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return fail(res, "Invalid credentials", 401);

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET!,
      { expiresIn: "24h" }
    );

    return ok(
      res,
      {
        token,
        user: {
          id: user.id,
          nama: user.nama,
          username: user.username,
          kdUser: user.kdUser,
          hakakses: user.hakakses,
          kdklinik: user.kdklinik,
          kdcabang: user.kdcabang,
        },
      },
      "Login success"
    );
  } catch (err) {
    next(err);
  }
}
