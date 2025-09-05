import { Body, Controller, Post } from "@nestjs/common";
import { AuthenService } from "./auth.service";
import { SignInDto } from "./dto/signin.dto";

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthenService) { }

    // @Post("signIn")
    // async signIn(@Body() dto: SignInDto) {
    //     return await this.authService.signIn(dto);
    // }

    // @Post("signUp")
    // async signUp(@Body() dto: SignInDto) {
    //     const user = await this.authService.signUp(dto);
    //     return user;
    // }

    @Post("authenticate")
    async signIn(@Body() dto: SignInDto) {
        return await this.authService.authenticate(dto);
    }

}