import express from 'express';
import { uploadMultiple } from '../middlewares/multer.middleware.js';
import { uploadMenTshirts, getTshirtsbycolor, getTshirtsbySize } from '../controllers/menTshirts.controller.js';


const router = express.Router();

router.post('/upload-men-tshirts', uploadMultiple, uploadMenTshirts);
router.post('/get-tshirts-by-color', getTshirtsbycolor);
router.post('/get-tshirts-by-size', getTshirtsbySize);




export default router;



