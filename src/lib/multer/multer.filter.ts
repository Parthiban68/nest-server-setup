export const imageFilter = (req: string, file: any, cb: any) => {
  if (!file.mimetype.match(/^image\//)) {
    return cb(new Error("Only  image files are allowed!"), false);
  }
  cb(null, true);
};
