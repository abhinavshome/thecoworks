import express from "express";
import { create, get, updateStatus } from "../controllers/lead.controller.js";

const router = express.Router();

router.post("/lead-create", create);
router.get("/lead-get", get);
router.put("/lead-status/:id", updateStatus);

export default router;
