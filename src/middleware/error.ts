import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import { fail } from "../utils/response";

export function notFoundHandler(_req: Request, res: Response) {
  return fail(res, "Route not found", 404);
}

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ZodError) {
    return fail(res, "Validation error", 400, err.flatten());
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return fail(res, "Duplicate value (unique constraint)", 409, {
        target: err.meta?.target,
      });
    }
    if (err.code === "P2025") {
      return fail(res, "Resource not found", 404);
    }
  }

  if (err.name === "UnauthorizedError" || err.message === "Unauthorized") {
    return fail(res, "Unauthorized", 401);
  }

  console.error("[ERROR]", err);
  return fail(res, "Internal Server Error", 500);
}
