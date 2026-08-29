import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
@Module({
  imports: [JwtModule.registerAsync({
    global: true,
    inject: [ConfigService],
    useFactory: (config: ConfigService) => ({
      secret: config.get<string>('JWT_SECRET') ?? 'development-only-change-me-32-chars',
      signOptions: { expiresIn: '7d' },
    }),
  })],
  controllers: [AuthController], providers: [AuthService, JwtAuthGuard], exports: [JwtAuthGuard],
})
export class AuthModule {}
