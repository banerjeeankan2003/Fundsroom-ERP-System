import { Router } from "express";

import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";

import { verifyToken } from "../middleware/authMiddleware";
import { allowRoles } from "../middleware/roleMiddleware";

const router = Router();

router.get("/", verifyToken, getProducts);

router.post(
  "/",
  verifyToken,
  allowRoles("Admin", "Warehouse"),
  createProduct
);

router.put(
  "/:id",
  verifyToken,
  allowRoles("Admin", "Warehouse"),
  updateProduct
);

router.delete(
  "/:id",
  verifyToken,
  allowRoles("Admin"),
  deleteProduct
);

export default router;