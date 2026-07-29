import { Router } from "express";

import {
  createChallan,
  getChallans,
} from "../controllers/salesController";

import { verifyToken } from "../middleware/authMiddleware";
import { allowRoles } from "../middleware/roleMiddleware";

const router = Router();

router.get("/", verifyToken, getChallans);

router.post(
  "/",
  verifyToken,
  allowRoles("Admin", "Sales"),
  createChallan
);

export default router;