import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt'
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService, private jwtService: JwtService) { }

    async register(dto: RegisterDto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        })
        if (user) {
            throw new ConflictException();
        }

        const hashPassword = await bcrypt.hash(dto.password, 8)

        const newUser = await this.prisma.user.create({
            data: {
                fullname: dto.fullname,
                email: dto.email,
                password: hashPassword,
                role: dto.role
            },
            select: {
                id: true,
                fullname: true,
                email: true,
                role: true,
                createdAt: true
            }
        })


        return {
            message: "User yaratildi",
            user: newUser
        }
    }


    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique(({
            where: { email: dto.email }
        }))

        if (!user) {
            throw new UnauthorizedException("Email topilmadi")
        }

        const bcryptPassword = await bcrypt.compare(dto.password, user.password)

        if (!bcryptPassword) {
            throw new UnauthorizedException("Parol noto'g'ri kiritilgan")
        }

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role
        }


        const token = await this.jwtService.signAsync(payload)

        return {
            message: "User topildi",
            user: {
                id: user.id,
                fullname: user.fullname,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
            },
            accessToken: token

        }
    }
}
