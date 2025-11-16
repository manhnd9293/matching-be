import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import * as dotenv from 'dotenv';

// const envFound = config({
//   path: `./.env.${process.env.NODE_ENV || 'dev'}`,
// });
// if (!envFound) throw new Error("Couldn't find .env file");

dotenv.config();
export const connectionSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT!),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  logging: false,
  synchronize: false,
  entities: [ __dirname + '/src/**/*.entity{.ts,.js}'],
  migrations: [__dirname  + '/dist/migrations/**/*{.ts,.js}'],
  migrationsTableName: 'migrations',
});
