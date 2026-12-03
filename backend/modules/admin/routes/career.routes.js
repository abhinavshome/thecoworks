import express from 'express';
import { create, deleteCareer, get, getById, update } from '../controllers/career.controller.js';

const router  = express.Router();
router.post('/career-create',create);
router.get('/career-get',get);
router.get('/career-get/:id', getById); 
router.put('/career-update/:id', update); 
router.delete('/career-delete/:id', deleteCareer); 


export default router;