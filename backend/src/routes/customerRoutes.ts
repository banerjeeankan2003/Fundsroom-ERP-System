import { Router } from "express";

import {
  createCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController";

import { verifyToken } from "../middleware/authMiddleware";
import { allowRoles } from "../middleware/roleMiddleware";

const router = Router();

router.get("/", verifyToken, getCustomers);

router.post(
  "/",
  verifyToken,
  allowRoles("Admin", "Sales"),
  createCustomer
);

router.put(
  "/:id",
  verifyToken,
  allowRoles("Admin", "Sales"),
  updateCustomer
);

router.delete(
  "/:id",
  verifyToken,
  allowRoles("Admin"),
  deleteCustomer
);

export default router;