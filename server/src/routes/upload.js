import { Router } from "express";
import multer from "multer";
import ImageKit from "imagekit";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

router.post("/", requireAuth, upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file provided" });
    const result = await imagekit.upload({
      file: req.file.buffer,
      fileName: req.file.originalname,
      useUniqueFileName: true,
    });
    res.json({ url: result.url, fileId: result.fileId });
  } catch (e) {
    next(e);
  }
});

export default router;
