import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";

export const validateBody =
  (schema: ZodSchema<any>) =>
  (req: Request, res: Response, next: NextFunction) => {
    const parse = schema.safeParse(req.body);

    if (!parse.success) {
      return res
        .status(400)
        .json({ message: "Validation error", errors: parse.error.flatten() });
    }
    req.body = parse.data;
    next();
  };
