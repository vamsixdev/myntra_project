import express from 'express';
import { saveAddress, getAddresses } from '../controllers/address.controller.js';
import { privacyToken } from '../middlewares/privacy.js';
import { uploadAddress } from '../middlewares/multer.address.js';

const router = express.Router();

router.post('/address', privacyToken, uploadAddress.single('addressFile'), saveAddress);
router.get('/addresses', privacyToken, getAddresses);

export default router;