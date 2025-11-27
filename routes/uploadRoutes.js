import express from "express";
import cloudinary from "../config/cloudinary.js";
import upload from "../middleware/upload.js";
const router = express.Router();

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileStr = req.file.buffer.toString("base64");
    const dataUri = `data:${req.file.mimetype};base64,${fileStr}`;

    
    const result = await cloudinary.uploader.upload(dataUri, {
      folder: "library_books", // Cloudinary folder
    });

    res.status(200).json({
  message: "Image uploaded successfully",
  url: result.secure_url  
});
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
});

export default router;