import { BadRequestException, Injectable } from '@nestjs/common';
import { LoginDto } from './dtos/login.dto';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './interfaces/jwt-payload';
import { UsersService } from '../users/users.service';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../users/entity/user.entity';
import { Repository } from 'typeorm';
import { compare, genSalt, hash } from 'bcrypt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
    @InjectRepository(UserEntity)
    private readonly userEntityRepository: Repository<UserEntity>,
  ) {}
  async login(loginData: LoginDto) {
    const { email, password } = loginData;
    const user = await this.userEntityRepository.findOne({
      where: {
        email,
      },
      select: {
        password: true,
        id: true,
      },
    });

    if (!user) {
      throw new BadRequestException('Invalid login data');
    }

    const isMatch = await compare(password, user.password);
    if (!isMatch) {
      throw new BadRequestException('Invalid login data');
    }

    const jwtPayload: JwtPayload = {
      email,
      sub: user.id,
    };

    const token = {
      atk: this.jwtService.sign(jwtPayload, {
        secret: this.configService.get('jwt.secret'),
        expiresIn: this.configService.get('jwt.expire'),
      }),
      rtk: this.jwtService.sign(jwtPayload, {
        secret: this.configService.get('jwt.refreshSecret'),
        expiresIn: this.configService.get('jwt.refreshExpire'),
      }),
    };

    return token;
  }

  async register(loginData: LoginDto) {
    const { email, password } = loginData;
    const checkUser = await this.userEntityRepository.findOne({
      where: {
        email,
      },
    });

    if (checkUser) {
      throw new BadRequestException('User exist');
    }
    const salt = await genSalt();
    const userEntity = this.userEntityRepository.create({
      email,
      password: await hash(password, salt),
    });

    return this.userEntityRepository.save(userEntity);
  }

  getNewAccessToken(user: UserEntity) {
    const jwtPayload: JwtPayload = {
      email: user.email,
      sub: user.id,
    };

    return {
      atk: this.jwtService.sign(jwtPayload, {
        secret: this.configService.get('jwt.secret'),
        expiresIn: this.configService.get('jwt.expire'),
      }),
    };
  }
}
