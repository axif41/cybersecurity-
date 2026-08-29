import { IsEmail, IsOptional, IsString, Length, MinLength } from 'class-validator';
export class SignupDto { @IsEmail() email!: string; @MinLength(8) password!: string; @IsOptional() @IsString() name?: string; }
export class LoginDto { @IsEmail() email!: string; @IsString() password!: string; }
export class OtpRequestDto { @IsEmail() email!: string; }
export class OtpVerifyDto { @IsEmail() email!: string; @Length(6, 6) code!: string; }
