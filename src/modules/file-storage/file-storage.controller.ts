import {
  Controller,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileStorageService } from './file-storage.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('file-storage')
export class FileStorageController {
  constructor(private readonly fileStorageService: FileStorageService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    return this.fileStorageService.saveUploadFile({ file });
  }

  @Get(':fileId')
  getFileUrl(@Param('fileId') id: string) {
    return this.fileStorageService.createPreSignedUrl(id);
  }
}
