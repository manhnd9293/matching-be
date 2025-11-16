import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FileEntity } from './entities/file.entity';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { GetObjectCommand, S3 } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { UploadFileInput } from './interfaces/upload-file.input';

@Injectable()
export class FileStorageService {
  private readonly s3: S3;

  constructor(
    @InjectRepository(FileEntity)
    private readonly fileEntityRepository: Repository<FileEntity>,
    private readonly configService: ConfigService,
  ) {
    this.s3 = new S3({
      region: this.configService.get('aws.bucketRegion')!,
      credentials: {
        accessKeyId: this.configService.get('aws.accessKeyId')!,
        secretAccessKey: this.configService.get('aws.secretAccessKey')!,
      },
    });
  }

  async saveUploadFile(args: UploadFileInput) {
    const { file, destination, filename } = args;
    const storeFileName = filename ? filename : file.originalname;
    const key = destination
      ? `${destination}/${storeFileName}`
      : `commons/${storeFileName}`;
    await this.s3.putObject({
      Bucket: this.configService.get('aws.bucketName'),
      Body: file.buffer,
      ContentType: file.mimetype,
      Key: key,
    });
    const fileEntity = this.fileEntityRepository.create({
      name: storeFileName,
      mimetype: file.mimetype,
      size: file.size,
      s3Key: key,
    });

    return this.fileEntityRepository.save(fileEntity);
  }

  async createPreSignedUrl(fileId: string) {
    const fileEntity = await this.fileEntityRepository.findOne({
      where: {
        id: fileId,
      },
    });

    if (!fileEntity) {
      throw new NotFoundException('File not found');
    }

    const command = new GetObjectCommand({
      Bucket: this.configService.get('aws.bucketName'),
      Key: fileEntity.s3Key,
    });

    return getSignedUrl(this.s3, command, { expiresIn: 10000 });
  }

  async softDeleteFile(fileId: string) {
    await this.fileEntityRepository.softDelete({ id: fileId });
    return 'done';
  }

  async hardDeleteFile(fileId: string) {
    const file = await this.fileEntityRepository.findOne({
      where: {
        id: fileId,
      },
    });

    if (!file) {
      return;
    }

    await this.s3.deleteObject({
      Bucket: this.configService.get('aws.bucketName'),
      Key: file.s3Key,
    });

    await this.fileEntityRepository.delete({
      id: fileId,
    });
  }
}
