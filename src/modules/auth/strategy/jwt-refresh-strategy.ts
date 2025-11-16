import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import * as process from 'process';
import { UsersService } from '../../users/users.service';
import { JwtPayload } from '../interfaces/jwt-payload';
import { UserEntity } from '../../users/entity/user.entity';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(private readonly usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_REFRESH_SECRET!,
    });
  }
  async validate(payload: JwtPayload): Promise<UserEntity | null> {
    const { email } = payload;
    return this.usersService.findByUserEmail(email);
  }
}
