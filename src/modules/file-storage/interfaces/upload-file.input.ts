export class UploadFileInput {
  file: Express.Multer.File;
  destination?: string;
  filename?: string;
}
