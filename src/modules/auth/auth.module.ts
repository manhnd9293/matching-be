import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import * as process from 'process';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../users/entity/user.entity';
import { UsersModule } from '../users/users.module';
import { UsersService } from '../users/users.service';
import { JwtStrategy } from './strategy/jwt-strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { JwtRefreshStrategy } from './strategy/jwt-refresh-strategy';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: process.env.JWT_EXPIRE,
      },
      global: true,
    }),
    TypeOrmModule.forFeature([UserEntity]),
    UsersModule,
  ],
  providers: [
    AuthService,
    UsersService,
    JwtStrategy,
    JwtAuthGuard,
    JwtRefreshStrategy,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
