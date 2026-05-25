import express from 'express';
import { login, verifyOtp, resendotp, register, getAllusersByToken, getuserbyID, loginwithtoken } from '../controllers/registrations.controller.js';
import { privacyToken } from '../middlewares/privacy.js';
import { upload } from '../middlewares/multer.middleware.js';
import { imageUpload } from '../controllers/registrations.controller.js';

const cupload = upload.fields([
     {name: "image", maxCount: 1},
]);


const router = express.Router();

console.log('Loading registration routes...');






router.post('/login', login);
router.post('/register', register);
 router.post('/loginbytoken', loginwithtoken);
router.post('/verify-otp', privacyToken, verifyOtp);
router.get('/resend-otp', resendotp);
router.get('/getallusersbytoken', getAllusersByToken);
router.get('/getuserbyid', getuserbyID);


router.post('/imageUpload', cupload, imageUpload)


console.log('Registration routes loaded:', router.stack.map(l => l.route?.path));

export default router;


