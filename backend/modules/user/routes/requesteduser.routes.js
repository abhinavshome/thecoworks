import express from "express";
import {
  register,get,deleteuser
} from "../controllers/requesteduser.controller.js";

const router = express.Router();

router.post("/requesteduser-create", register);
router.get("/requesteduser-get", get);
router.delete("/requesteduser-delete/:id", deleteuser);

export default router;
