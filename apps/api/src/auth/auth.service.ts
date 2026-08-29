import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { randomInt } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, SignupDto } from './auth.dto';
@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService) {}
  async signup(dto: SignupDto) {
    if (await this.prisma.user.findUnique({ where: { email: dto.email.toLowerCase() } })) throw new ConflictException('An account already exists');
    const user = await this.prisma.user.create({ data: { email: dto.email.toLowerCase(), name: dto.name, passwordHash: await hash(dto.password, 12) } });
    return this.issue(user);
  }
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email.toLowerCase() } });
    if (!user?.passwordHash || !(await compare(dto.password, user.passwordHash))) throw new UnauthorizedException('Invalid email or password');
    return this.issue(user);
  }
  async requestOtp(email: string) {
    const user = await this.prisma.user.upsert({ where: { email: email.toLowerCase() }, update: {}, create: { email: email.toLowerCase() } });
    const code = randomInt(100000, 1000000).toString();
    await this.prisma.otpCode.create({ data: { userId: user.id, codeHash: await hash(code, 10), expiresAt: new Date(Date.now() + 10 * 60_000) } });
    // Replace this development delivery hook with the selected transactional email provider.
    return { sent: true, ...(process.env.NODE_ENV !== 'production' ? { developmentCode: code } : {}) };
  }
  async verifyOtp(email: string, code: string) {
    const user = await this.prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    const otp = user && await this.prisma.otpCode.findFirst({ where: { userId: user.id, consumedAt: null, expiresAt: { gt: new Date() } }, orderBy: { createdAt: 'desc' } });
    if (!user || !otp || !(await compare(code, otp.codeHash))) throw new UnauthorizedException('Invalid or expired code');
    await this.prisma.otpCode.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });
    return this.issue(user);
  }
  private issue(user: { id: string; email: string; name: string | null; plan: string; createdAt: Date }) {
    return { accessToken: this.jwt.sign({ sub: user.id, email: user.email }), user: { ...user, createdAt: user.createdAt.toISOString() } };
  }
}
