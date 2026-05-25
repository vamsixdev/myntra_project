import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';

dotenv.config();

import db from './connections.js';
import registrationRoutes from './src/routes/registration.route.js';
import menImagesRoute from './src/routes/menImages.route.js';

import menTshirtsRoute from './src/routes/menTshirts.route.js'
import menTshirtRoute from './src/routes/menTshirt.route.js'
import addressRoute from './src/routes/address.route.js'
import bookingRoute from './src/routes/booking.route.js'
import womenImagesRoute from './src/routes/womenImages.route.js'
import womenKurtasRoute from './src/routes/womenKurtas.route.js'

const app = express();

const corsOptions = {
  origin: process.env.CORS_ORIGIN || '*',
  optionsSuccessStatus: 200,
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());
app.use('/images', express.static('public/images'));

app.get('/test', (req, res) => res.json({ message: 'test ok' }));

console.log('Registering routes...');
app.use('/api', registrationRoutes);
app.use('/api', menImagesRoute);
console.log('Routes registered');


app.use('/api', menTshirtsRoute);
app.use('/api', menTshirtRoute);
app.use('/api', addressRoute);
app.use('/api', bookingRoute);
app.use('/api', womenImagesRoute);
app.use('/api', womenKurtasRoute);

/*
const storage = multer.diskStorage({
  destination: function(req, file, cb){
    cb(null, '/uploads')
  },
   filename: function(req, file, cb) {
    const unique = Date.now() + '-' + file.originalname;
    cb(null, 'unique');
   }
});

const upload = multer({storage: storage})

app.post("/upload", upload.array("images", 100), (req, res) => {
  const filepaths = req.files.map((file) => file.path);

   return res.status(200).json({
      success: true,
      paths: filepaths,
   });

});

*/

export default app;