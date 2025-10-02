import { Router } from "express";
import { login } from "../controllers/auth.controller";
import { validateBody } from "../middleware/validate";
import { loginSchema } from "../schemas/auth.schema";

const router = Router();
router.post("/login", validateBody(loginSchema), login);

export default router;
