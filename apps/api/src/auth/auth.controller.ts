import { Body, Controller, Post } from '@nestjs/common';
import { AllowPlatform } from '../common/decorators/allow-platform.decorator';
import { Public } from '../common/decorators/public.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RefreshDto } from './dto/refresh.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
@AllowPlatform()
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @Public()
  async login(@Body() dto: LoginDto, @Tenant() tenant: any) {
    const tenantSlug = dto.tenantSlug || (tenant?.isPlatformRequest ? undefined : tenant?.tenantSlug);
    return this.authService.login(dto.email, dto.password, tenantSlug);
  }

  @Post('refresh')
  @Public()
  async refresh(@Body() dto: RefreshDto) {
    return this.authService.refresh(dto.refreshToken);
  }

  @Post('logout')
  async logout(@Body() dto: RefreshDto) {
    return this.authService.revoke(dto.refreshToken);
  }

  @Post('register')
  @Public()
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('verify-email')
  @Public()
  async verify(@Body() body: { token: string }) {
    return this.authService.verifyEmail(body.token);
  }
}
