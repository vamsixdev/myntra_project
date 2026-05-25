import multer from 'multer';
import {v4 as uuidv4} from 'uuid';


const storage = multer.diskStorage({
     destination: (req, file, cb) => {
      let folder = "public/images";
    cb(null, folder);
  },
filename: (req, file, cb)  =>{
     const filename = file.originalname.toLowerCase().split(" ").join("-");
     cb(null, filename);
   }
});

const allowedMimes = [
   "image/jpeg",
   "image/jpg", 
   "image/png",
   "image/webp",
   "application/pdf",
   "image/svg+xml",
   "video/mp4",
   "application/html",
   "text/html"
];

export var upload = multer({
   storage: storage,
fileFilter: (req, file, cb) => {
      if (allowedMimes.includes(file.mimetype)) {
         cb(null, true);
      } else {
         cb(null, false);
         return cb(
            new Error(`File type ${file.mimetype} is not allowed. Allowed types: ${allowedMimes.join(", ")}`),
            false
         );
      }
   }
});

export var uploadMultiple = multer({
   storage: storage,
   fileFilter: (req, file, cb) => {
      if (allowedMimes.includes(file.mimetype)) {
         cb(null, true);
      } else {
         cb(null, false);
         return cb(
            new Error(`File type ${file.mimetype} is not allowed. Allowed types: ${allowedMimes.join(", ")}`),
            false
         );
      }
   }
}).any();

// const upload = multer({storage: storage})