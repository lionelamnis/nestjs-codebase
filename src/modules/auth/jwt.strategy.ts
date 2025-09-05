import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

export class JWTStrategy extends PassportStrategy(Strategy) {

    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // lấy token từ header Authorization: Bearer <token>
            ignoreExpiration: false, // hết hạn sẽ reject
            secretOrKey: process.env.JWT_ACCESS_SECRET as string, // bí mật để verify token
        })
    }

    validate(payload: any) {
        // payload là dữ liệu đã được giải mã từ JWT
        // Gắn vào req.user
        return {
            user_id: payload.sub,
            email: payload.email,
            // Thêm trường khác nếu JWT có
        };
    }

}