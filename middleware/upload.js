import multer from 'multer';

const storage = multer.memoryStorage();  // RAM mein temporarily

const fileFilter = (req, file, cb) => {
  
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);  
  } else {
    cb(new Error('Only images allowed'), false);  // Reject
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },  // 5MB max
  fileFilter: fileFilter
});

export default upload;