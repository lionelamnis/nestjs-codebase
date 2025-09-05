import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { PrivyClient } from "@privy-io/server-auth";
import { Repository } from "typeorm";
import { Users } from "../../entities/Users";
import { SignInDto, SignUpDto } from "./dto/signin.dto";
import * as crypto from 'crypto';

@Injectable()
export class AuthenService {
    private privy: PrivyClient;

    constructor(
        private configService: ConfigService,
        private jwtService: JwtService,
        @InjectRepository(Users)
        private usersRepo: Repository<Users>
    ) {
        this.privy = new PrivyClient(
            this.configService.get<string>("PRIVY_APP_ID") as string,
            this.configService.get<string>("PRIVY_APP_SECRET") as string
        );
    }

    /**
     * 
     * @param dto 
     */
    async authenticate(dto: SignInDto) {
        try {
            const { email, token } = dto;

            const { external_userid } = await this.verifyPrivyToken(token);

            // FIND user by external_userid
            const user = await this.usersRepo.findOne({
                where: {
                    externalUserid: external_userid,
                }
            })

            // if not exists -> create
            let payload;
            if (!user) {
                const newUser = this.usersRepo.create({
                    email,
                    externalUserid: external_userid,
                    password: this.generatePassword()
                });
                await this.usersRepo.save(newUser);

                // create JWT and return
                payload = {
                    sub: newUser.userId,
                    email: newUser.email,
                    external_userid: newUser.externalUserid
                }
            } else {
                payload = {
                    sub: user.userId,
                    email: user.email,
                    external_userid: user.externalUserid
                }
            }

            const jwt_tokens = this.generateJWT(payload);
            return {
                ...jwt_tokens,
                user: payload
            }

        } catch (error) {
            console.error('Authenticate error: ', error);
            throw new UnauthorizedException(error.message);
        }
    }

    /**
     * Sign in function
     * Receipt JWT token from privy - verify and give a new JWT
     * @param dto 
     * @returns 
     */
    async signIn(dto: SignInDto) {
        try {
            const { email, token } = dto;

            const { external_userid } = await this.verifyPrivyToken(token);

            // find in DB
            const user = await this.usersRepo.findOne({
                where: {
                    externalUserid: external_userid,
                    email
                }
            });

            if (!user) {
                throw new NotFoundException('User not found');
            }

            // create JWT and return
            const payload = {
                sub: user.userId,
                email: user.email,
                external_userid: user.externalUserid
            }

            const jwt_tokens = this.generateJWT(payload);
            return {
                ...jwt_tokens,
                user: payload
            }
        } catch (error) {
            console.error('login error: ', error);
            throw new UnauthorizedException(error.message);
        }

    }

    /**
     * Signup
     * Verify token from privy
     * get users from db - return false if user existed
     * create new users
     * return user and jwt
     * @param dto 
     */
    async signUp(dto: SignUpDto) {
        try {
            const { email, token } = dto;
            const { external_userid } = await this.verifyPrivyToken(token);

            const newUser = this.usersRepo.create({
                email,
                externalUserid: external_userid,
                password: this.generatePassword()
            });
            await this.usersRepo.save(newUser);

            const payload = {
                sub: newUser.userId,
                email: email,
                external_userid: external_userid
            }

            const jwt_tokens = this.generateJWT(payload);

            return {
                ...jwt_tokens,
                user: payload
            }

        } catch (error) {
            console.error('signup error: ', error);
            if (error.code === '23505') { // unique_violation PostgreSQL
                throw new Error('User already exists');
            }
            throw new Error('Signup Error');
        }
    }

    private generatePassword(length = 12) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
        const randomBytes = crypto.randomBytes(length);
        let password = '';
        for (let i = 0; i < length; i++) {
            password += chars[randomBytes[i] % chars.length];
        }
        return password;
    }

    private async verifyPrivyToken(token: string) {
        try {
            // return { external_userid: 'external_userid111', issuer: 'issuer', appId: 123 };
            const verifiedClaims: any = await this.privy.verifyAuthToken(token);
            const { appId, userId: external_userid, issuer } = verifiedClaims;
            console.log(`Verify Privy Token with token: ${token} return : ${JSON.stringify(verifiedClaims)}`);

            const expectedAppId = this.configService.get<string>('PRIVY_APP_ID');
            const expectedIssuer = this.configService.get<string>('PRIVY_ISSUER');

            console.log('expectedAppId', expectedAppId, expectedIssuer);
            console.log('appId', appId, issuer);

            if (appId != expectedAppId || issuer != expectedIssuer) {
                throw new UnauthorizedException('Invalid appid or issuer');
            }

            return { external_userid, issuer, appId };
        } catch (error) {
            console.error(`verifyPrivyToken fail: ${error}`);
            throw error;
        }
    }

    private generateJWT(data: any) {
        const { sub, email, external_userid } = data;

        const payload = {
            sub, email, external_userid
        }

        const access_token = this.jwtService.sign(
            payload,
            { secret: this.configService.get('JWT_ACCESS_SECRET'), expiresIn: '7d' }
        )

        const refresh_token = this.jwtService.sign(
            payload,
            { secret: this.configService.get('JWT_REFRESH_SECRET'), expiresIn: '7d' }
        )

        return { access_token, refresh_token }
    }

}