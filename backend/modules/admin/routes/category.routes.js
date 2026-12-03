import express from 'express';
import { create, deleteCategory, get, getById, update } from '../controllers/category.controller.js';

const router  = express.Router();
router.post('/category-create',create);
router.get('/category-get',get);
router.get('/category-get/:id', getById); 
router.put('/category-update/:id', update); 
router.delete('/category-delete/:id', deleteCategory); 





export default router;