// routes/applicant.route.js
import express from 'express';
import { create, get, updateStatus } from '../controllers/applicant.controller.js';

import upload from '../../../utils/multer.js';

const router = express.Router();

router.post('/applicant-create', upload.single('resume'), create);
router.get('/applicant-get', get);
router.put('/applicant-status/:id', updateStatus);

export default router;
