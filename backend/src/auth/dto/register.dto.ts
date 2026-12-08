import { Role } from "@prisma/client";
import { IsEmail, IsEnum, IsNotEmpty,  IsString, MinLength } from "class-validator";

export class RegisterDto {
    @IsNotEmpty()
    @IsString()
    fullname: string

    @IsEmail()
    @IsString()
    email: string

    @IsString()
    @MinLength(8)
    password: string

    @IsEnum(Role)
    role: Role
}