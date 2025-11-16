import { AbstractBaseEntity } from '../../../common/entities/abstract-base.entity';
import { Column, Entity } from 'typeorm';

@Entity('files')
export class FileEntity extends AbstractBaseEntity {
  @Column({ name: 'size', nullable: true })
  size: number;

  @Column({ name: 'minetype', nullable: true })
  mimetype: string;

  @Column({ name: 'name', nullable: false })
  name: string;

  @Column({ name: 's3_key', nullable: false })
  s3Key: string;
}
