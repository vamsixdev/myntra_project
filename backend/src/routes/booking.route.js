import express from 'express';
import { upload } from '../middlewares/multer.middleware.js';
import { addToBag, getCart, createBooking, deleteitem } from '../controllers/booking.controller.js';
import { privacyToken } from '../middlewares/privacy.js';

const router = express.Router();

// 1. Add to Bag API (with multer for the image)
router.post('/add-to-bag', privacyToken, upload.single('image'), addToBag);

// 2. Get Cart API
router.post('/get-cart', privacyToken, getCart);

// 3. Create Booking API (Final Order)
router.post('/create-booking', privacyToken, createBooking);

router.delete('/deleteitem/:id', privacyToken, deleteitem);

export default router;