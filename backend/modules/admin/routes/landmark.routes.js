import express from 'express';
import { create,get } from '../controllers/landmark.controller.js';

const router  = express.Router();
router.post('/landmark-create',create);
router.get('/landmark-get',get);
// router.get('/backlink-get/:id', getById); 
// router.put('/backlink-update/:id', update); 
// router.delete('/backlink-delete/:id', deleteBacklink); 

export default router;