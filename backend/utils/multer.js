import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 }, // 200MB for videos/images (adjust as needed)
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      // Documents
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

      // Images
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/svg+xml",

      // Videos
      "video/mp4",
      "video/quicktime", // .mov
      "video/x-msvideo", // .avi
      "video/mpeg",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return cb(
        new Error("Only PDF, DOC, DOCX, image, and video files are allowed!"),
        false,
      );
    }

    cb(null, true);
  },
});

export default upload;
