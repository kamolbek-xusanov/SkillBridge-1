import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { dot } from 'node:test/reporters';
import { JwtGuard } from './guards/jwt-auth.guards';
import { JwtStrategy } from './strategies/jwt.strategy';
import { Request } from 'express';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) { }

    @Post('register')
    register(@Body() dto: RegisterDto) {
        return this.authService.register(dto)
    }

    @Post('login')
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto)
    }

    @UseGuards(JwtGuard)
    @Get('profile')
    profile(@Req() req: any) {
        return req.user;
    }

}
