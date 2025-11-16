import * as process from 'process';

export default () => ({
  port: parseInt(process.env.PORT!, 10) || 3000,
  database: {
    type: 'postgres',
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT!, 10) || 5432,
    username: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    synchronize: process.env.NODE_ENV !== 'production',
    autoLoadEntities: true,
    logging: false,
    // ssl: {
    // rejectUnauthorized: true,
    // ca: fs.readFileSync('src/config/db/ca.pem').toString(),
    // require: false,
    // rejectUnauthorized: false,
    // },
  },
  appUrl: process.env.APP_URL,

  jwt: {
    secret: process.env.JWT_SECRET,
    expire: process.env.JWT_EXPIRE,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpire: process.env.JWT_REFRESH_EXPIRE,
  },

  aws: {
    bucketName: process.env.AWS_S3_BUCKET_NAME,
    bucketRegion: process.env.AWS_S3_BUCKET_REGION,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },

  throttle: {
    ttl: process.env.THROTTLE_TTL,
    limit: process.env.TROTTLE_LIMIT,
  },

  email: {
    username: process.env.EMAIL_USERNAME,
    password: process.env.EMAIL_PASSWORD,
    service: process.env.EMAIL_SERVICE,
  },
});
