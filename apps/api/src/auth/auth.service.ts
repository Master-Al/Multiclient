import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import crypto from 'crypto';
import { verifyPassword } from '../common/utils/password.util';
import { UsersService } from '../users/users.service';
import { RbacService } from '../rbac/rbac.service';
import { TenantsService } from '../tenants/tenants.service';
import { EmailService } from '../email/email.service';
import { RefreshToken, RefreshTokenDocument } from './schemas/refresh-token.schema';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private rbacService: RbacService,
    private tenantsService: TenantsService,
    private jwtService: JwtService,
    private config: ConfigService,
    private emailService: EmailService,
    @InjectModel(RefreshToken.name) private tokenModel: Model<RefreshTokenDocument>
  ) {}

  private hashToken(token: string) {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  async validateUser(email: string, password: string, tenantId?: string) {
    const user = await this.usersService.findByEmail(email, tenantId);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (!tenantId && !user.isSuperAdmin) {
      throw new UnauthorizedException('Tenant required');
    }
    if (!user.emailVerified && !user.isSuperAdmin) {
      throw new UnauthorizedException('Email not verified');
    }
    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return user;
  }

  async login(email: string, password: string, tenantSlug?: string) {
    let tenantId: string | undefined;

    if (tenantSlug) {
      const tenant = await this.tenantsService.findBySlug(tenantSlug);
      if (!tenant) {
        throw new UnauthorizedException('Tenant not found');
      }
      tenantId = tenant.id;
    }

    const user = await this.validateUser(email, password, tenantId);
    const permissions = await this.rbacService.permissionsForRoles(
      user.tenantId || '',
      user.roles || []
    );

    const mergedPermissions = Array.from(
      new Set([...(user.permissions || []), ...permissions])
    );

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      tenantId: user.tenantId,
      roles: user.roles,
      permissions: mergedPermissions,
      isSuperAdmin: user.isSuperAdmin
    });

    const refreshToken = crypto.randomBytes(40).toString('hex');
    const refreshExpires = this.config.get<string>('auth.refreshExpiresIn') || '30d';
    const expiresAt = new Date(Date.now() + this.parseExpiry(refreshExpires));

    await this.tokenModel.create({
      userId: user.id,
      tokenHash: this.hashToken(refreshToken),
      expiresAt
    });

    const safeUser = this.sanitizeUser(user);
    safeUser.permissions = mergedPermissions;

    return {
      accessToken,
      refreshToken,
      user: safeUser
    };
  }

  async refresh(refreshToken: string) {
    const tokenHash = this.hashToken(refreshToken);
    const existing = await this.tokenModel.findOne({ tokenHash, revokedAt: null }).exec();
    if (!existing || existing.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token expired');
    }

    const user = await this.usersService.findById(existing.userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const permissions = await this.rbacService.permissionsForRoles(
      user.tenantId || '',
      user.roles || []
    );

    const mergedPermissions = Array.from(
      new Set([...(user.permissions || []), ...permissions])
    );

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      tenantId: user.tenantId,
      roles: user.roles,
      permissions: mergedPermissions,
      isSuperAdmin: user.isSuperAdmin
    });

    return { accessToken };
  }

  async revoke(refreshToken: string) {
    const tokenHash = this.hashToken(refreshToken);
    return this.tokenModel.findOneAndUpdate(
      { tokenHash },
      { revokedAt: new Date() },
      { new: true }
    );
  }

  async register(payload: { email: string; password: string; fullName: string; tenantId: string }) {
    await this.tenantsService.findById(payload.tenantId);
    const user = await this.usersService.create(payload);
    const verificationToken = crypto.randomBytes(16).toString('hex');

    user.emailVerificationToken = verificationToken;
    user.emailVerificationExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);
    await user.save();

    await this.emailService.sendTemplate(
      user.email,
      'Verify your email',
      `<p>Welcome to the platform. Use this token to verify your email: ${verificationToken}</p>`
    );
    await this.emailService.sendWelcome(user.email, user.fullName);

    return this.sanitizeUser(user);
  }

  async verifyEmail(token: string) {
    const user = await this.usersService.findByVerificationToken(token);
    if (!user || user.emailVerificationToken !== token) {
      throw new UnauthorizedException('Invalid token');
    }
    if (user.emailVerificationExpiresAt && user.emailVerificationExpiresAt < new Date()) {
      throw new UnauthorizedException('Token expired');
    }
    user.emailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpiresAt = undefined;
    const saved = await user.save();
    return this.sanitizeUser(saved);
  }

  private sanitizeUser(user: any) {
    const { passwordHash, emailVerificationToken, twoFactorSecret, ...safe } = user.toObject?.()
      ? user.toObject()
      : user;
    return safe;
  }

  private parseExpiry(value: string) {
    if (value.endsWith('d')) {
      const days = parseInt(value.replace('d', ''), 10);
      return days * 24 * 60 * 60 * 1000;
    }
    if (value.endsWith('h')) {
      const hours = parseInt(value.replace('h', ''), 10);
      return hours * 60 * 60 * 1000;
    }
    if (value.endsWith('m')) {
      const minutes = parseInt(value.replace('m', ''), 10);
      return minutes * 60 * 1000;
    }
    return parseInt(value, 10) * 1000;
  }
}
