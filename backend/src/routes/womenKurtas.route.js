import express from 'express';
import { upload, uploadMultiple } from '../middlewares/multer.middleware.js';
import { uploadWomenKurtas, saveKurtaImages, getKurtasbycolor, getKurtasbySize, getKurtaImages } from '../controllers/womenkurtas.controller.js';

const router = express.Router();

router.post('/upload-kurta-images', upload.any(), uploadWomenKurtas);
router.post('/save-kurta-images', uploadMultiple, saveKurtaImages);

router.post('/get-kurtas-by-color', getKurtasbycolor);
router.post('/get-kurtas-by-size', getKurtasbySize);
router.get('/get-kurta-images/:kurta_id', getKurtaImages);

export default router;
