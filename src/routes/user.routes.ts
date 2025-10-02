import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { baseUserSchema } from "../schemas/user.schema";
import {
  listUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller";

const router = Router();
router.use(requireAuth);

router.get("/", listUsers);
router.get("/:id", getUser);

router.post("/", validateBody(baseUserSchema), createUser);
router.patch("/:id", validateBody(baseUserSchema), updateUser);
router.delete("/:id", deleteUser);

export default router;
