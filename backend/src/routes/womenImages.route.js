import express from 'express';
import { upload } from '../middlewares/multer.middleware.js';
import { syncWomenImages } from '../controllers/womenImages.controller.js';

const router = express.Router();

// A single endpoint to sync (upload missing & fetch all)
router.post('/sync-women-images', upload.any(), syncWomenImages);

export default router;