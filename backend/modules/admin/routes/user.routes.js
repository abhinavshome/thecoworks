import express from "express";
import {
  register,login,get,deleteuser
} from "../controllers/user.controller.js";

const router = express.Router();

router.post("/user-register", register);
router.post("/user-login", login);
router.get("/user-get", get);
router.delete("/user-delete/:id", deleteuser);

export default router;
