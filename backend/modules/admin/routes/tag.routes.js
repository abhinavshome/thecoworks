import express from 'express';
import { create, deleteTag, get, getById, update } from '../controllers/tag.controller.js';

const router  = express.Router();
router.post('/tag-create',create);
router.get('/tag-get',get);
router.get('/tag-get/:id', getById); 
router.put('/tag-update/:id', update); 
router.delete('/tag-delete/:id', deleteTag); 





export default router;