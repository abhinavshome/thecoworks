import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';

cloudinary.config({
  cloud_name: 'dvghs9543',
  api_key: '184886313653366',
  api_secret: 'G-pVPCkNelvXGdNCwDdzvmaUHUE',
});

// ✅ Accepts buffer + mimetype for proper resource_type detection
export const uploadToCloudinary = (buffer, folder, filename, mimetype) => {
  return new Promise((resolve, reject) => {
    // ✅ Detect resource type: 'image' or 'raw'
    const resourceType = mimetype.startsWith('image/') ? 'image' : 'raw';

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: filename,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    const readable = new Readable();
    readable._read = () => {};
    readable.push(buffer);
    readable.push(null);
    readable.pipe(uploadStream);
  });
};
