import express from 'express';
import { saveTshirtImages, getTshirtImages } from '../controllers/menTshirt.controller.js';
import { uploadMultiple } from '../middlewares/multer.middleware.js';

const router = express.Router();

router.post('/save-tshirt-images', uploadMultiple, saveTshirtImages);
router.get('/get-tshirt-images/:tshirt_id', getTshirtImages);
// router.get('/get-cart-img/:id', getcartimgbyID);

export default router;
