import { Body, Controller, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { LoginDto, OtpRequestDto, OtpVerifyDto, SignupDto } from './auth.dto';
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Post('signup') @Throttle({ default: { limit: 5, ttl: 60_000 } }) signup(@Body() dto: SignupDto) { return this.auth.signup(dto); }
  @Post('login') @Throttle({ default: { limit: 10, ttl: 60_000 } }) login(@Body() dto: LoginDto) { return this.auth.login(dto); }
  @Post('otp/request') @Throttle({ default: { limit: 3, ttl: 60_000 } }) requestOtp(@Body() dto: OtpRequestDto) { return this.auth.requestOtp(dto.email); }
  @Post('otp/verify') verifyOtp(@Body() dto: OtpVerifyDto) { return this.auth.verifyOtp(dto.email, dto.code); }
}
