import { JwtModule } from "@nestjs/jwt";
import { AuthenService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Users } from "../../entities/Users";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { JWTStrategy } from "./jwt.strategy";

@Module({
    imports: [
        JwtModule.register({
            secret: process.env.JWT_SECRET_KEY, // hoặc từ .env
            signOptions: { expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN || '60000s' },
        }),
        TypeOrmModule.forFeature([Users])
    ],
    controllers: [AuthController],
    providers: [AuthenService, JwtAuthGuard, JWTStrategy],
    exports: [JwtAuthGuard]
})
export class AuthModule { }
