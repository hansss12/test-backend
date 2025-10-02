import { prisma } from "../config/prisma";
import type { NextFunction, Request, Response } from "express";
import * as bcrypt from "bcryptjs";
import { ok, created, fail } from "../utils/response";
import { UserReq } from "../types/user.interfaces";

const baseSelect = {
  id: true,
  nama: true,
  kdUser: true,
  username: true,
  hakakses: true,
  kdklinik: true,
  kdcabang: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function listUsers(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const requesterId = req.user!.id;
    const users = await prisma.user.findMany({
      orderBy: { id: "desc" },
      select: baseSelect,
    });
    const withFlag = users.map((u) => ({ ...u, isSelf: u.id === requesterId }));

    return ok(res, withFlag, "Users fetched");
  } catch (err) {
    return next(err);
  }
}

export async function getUser(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const user = await prisma.user.findUnique({
      where: { id },
      select: baseSelect,
    });
    if (!user) return fail(res, "Not found", 404);
    return ok(res, user, "User fetched");
  } catch (err) {
    return next(err);
  }
}

export async function createUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { nama, hakakses, kdUser, kdcabang, kdklinik, username, password } =
      req.body as UserReq;

    const passwordHash = await bcrypt.hash(password, 10);

    const createdUser = await prisma.user.create({
      data: {
        nama,
        hakakses,
        kdUser,
        kdcabang,
        kdklinik,
        username,
        passwordHash,
      },
      select: baseSelect,
    });
    return created(res, createdUser, "User created");
  } catch (e: any) {
    if (e?.code === "P2002") return fail(res, "Username already exists", 409);
    return next(e);
  }
}

export async function updateUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);
    const target = await prisma.user.findUnique({
      where: { id },
      select: baseSelect,
    });
    if (!target) return fail(res, "Not found", 404);

    const { nama, hakakses, kdUser, kdcabang, kdklinik, username, password } =
      req.body as UserReq;
    const passwordHash = await bcrypt.hash(password, 10);

    const updated = await prisma.user.update({
      where: { id },
      data: {
        nama,
        hakakses,
        kdUser,
        kdcabang,
        kdklinik,
        username,
        passwordHash,
      },
      select: baseSelect,
    });
    return ok(res, updated, "User updated");
  } catch (e: any) {
    if (e?.code === "P2002") return fail(res, "Email already exists", 409);
    return next(e);
  }
}

export async function deleteUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);
    const target = await prisma.user.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!target) return fail(res, "Not found", 404);

    await prisma.user.delete({ where: { id } });
    return ok(res, null, "User deleted", 200);
  } catch (e) {
    return next(e);
  }
}
