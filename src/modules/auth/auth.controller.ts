import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dtos/login.dto';
import { Public } from './decorators/public.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import { UserEntity } from '../users/entity/user.entity';
import { JwtRefreshAuthGuard } from './guards/jwt-refresh-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('/login')
  login(@Body() loginData: LoginDto) {
    return this.authService.login(loginData);
  }

  @Public()
  @Post('/register')
  register(@Body() loginData: LoginDto) {
    return this.authService.register(loginData);
  }

  @Get('/me')
  me(@CurrentUser() user: UserEntity) {
    return user;
  }

  @Public()
  @UseGuards(JwtRefreshAuthGuard)
  @Get('/refresh-atk')
  refreshJwtToken(@CurrentUser() user: UserEntity) {
    return this.authService.getNewAccessToken(user);
  }
}
