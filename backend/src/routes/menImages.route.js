import express from 'express';
import { uploadMultiple } from '../middlewares/multer.middleware.js';
import { uploadMenImages, getMenImages, deleteMenImage } from '../controllers/menImages.controller.js';

const router = express.Router();

router.post('/upload-men-images', uploadMultiple, uploadMenImages);
router.get('/get-men-images', getMenImages);
router.post('/get-men-images', getMenImages);
router.delete('/delete-men-image/:id', deleteMenImage);

export default router;