import express from 'express';
import { create, deleteBlog, get, getById, update,getBySlug } from '../controllers/blog.controller.js';
import upload from '../../../utils/multer.js';

const router = express.Router();

router.post('/blog-create', upload.single('image'), create);
router.get('/blog-get', get);
router.get('/blog-get/:id', getById);
router.get("/blog-slug/:slug", getBySlug);

router.put('/blog-update/:id', upload.single('image'), update);
router.delete('/blog-delete/:id', deleteBlog);

export default router;
