import express from "express";
import { Storage } from "@google-cloud/storage";
import path from "path";

const router = express.Router();

// GCP storage
const storage = new Storage({
  keyFilename: "gcpkey.json" // service account file
});

const bucket = storage.bucket("quickpik");

// Upload route
router.post("/", async (req, res) => {
  try {
    if (!req.files || !req.files.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const file = req.files.file;

    const blob = bucket.file(Date.now() + path.extname(file.name));

    const blobStream = blob.createWriteStream({
      resumable: false,
      contentType: file.mimetype,
    });

    blobStream.on("finish", () => {
      const publicUrl = `https://storage.googleapis.com/${bucket.name}/${blob.name}`;
      res.json({ url: publicUrl });
    });

    blobStream.end(file.data);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Upload failed" });
  }
});

export default router;
