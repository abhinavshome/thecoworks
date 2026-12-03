import express from "express";
import {
  register,
  login,
  get,
  getById,
  updateAdmin,
  deleteAdmin,
  me,
} from "../controllers/admin.controller.js";
import { verifyAdminToken } from "../../../middleware/authMiddlewareAdmin.js";

const router = express.Router();

router.post("/admin-register", register);
router.post("/admin-login", login);
router.get("/admin-get", get);
router.get("/admin-me", verifyAdminToken, me);
router.get("/admin-get/:id", getById);
router.put("/admin-update/:id", updateAdmin);
router.delete("/admin-delete/:id", deleteAdmin);

export default router;
