import express from "express";
import multer from "multer";
import sharp from "sharp";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());

// Multer config (store in memory, not on disk)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Upload & compress route
app.post("/compress", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send("No file uploaded");
    }

    // Compress with sharp
    const compressedBuffer = await sharp(req.file.buffer)
      .jpeg({ quality: 70 }) // adjust quality 0–100
      .toBuffer();

    res.set("Content-Type", "image/jpeg");
    res.send(compressedBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error compressing image");
  }
});

// Run server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on https://backend-my-app-yif1.onrender.com/compress`);
});
