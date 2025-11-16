import { Global, Module } from '@nestjs/common';
import { FileStorageService } from './file-storage.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileEntity } from './entities/file.entity';
import { FileStorageController } from './file-storage.controller';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([FileEntity])],
  providers: [FileStorageService],
  controllers: [FileStorageController],
})
export class FileStorageModule {}
