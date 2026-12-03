import express from "express";
import {
  create,
  get,
  updateStatus,
} from "../controllers/contact.controller.js";

const router = express.Router();
router.post("/contact-create", create);
router.get("/contact-get", get);
// router.get('/tag-get/:id', getById);
// router.put('/tag-update/:id', update);
// router.delete('/tag-delete/:id', deleteTag);
router.put("/contact-status/:id", updateStatus);

export default router;
