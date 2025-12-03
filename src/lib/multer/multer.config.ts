import { diskStorage } from "multer";
import { extname } from "node:path";
import { existsSync, mkdirSync } from "node:fs";

export const createMulterConfig = (folder: string, fileFilter: any) => {
  return {
    storage: diskStorage({
      destination: (req, file, callback) => {
        const uploadPath = `./upload/${folder}`;

        if (!existsSync(uploadPath)) {
          mkdirSync(uploadPath, { recursive: true });
        }

        callback(null, uploadPath);
      },
      filename: (req, file, callback) => {
        const fileName = Date.now() + "-" + Math.round(Math.random() * 1e9);

        callback(null, fileName + extname(file.originalname));
      },
    }),

    fileFilter: fileFilter ? fileFilter : undefined,
  };
};
