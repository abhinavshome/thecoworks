import express from 'express';
import { create, deleteBacklink, get, getById, update } from '../controllers/backlink.controller.js';

const router  = express.Router();
router.post('/backlink-create',create);
router.get('/backlink-get',get);
router.get('/backlink-get/:id', getById); 
router.put('/backlink-update/:id', update); 
router.delete('/backlink-delete/:id', deleteBacklink); 

export default router;