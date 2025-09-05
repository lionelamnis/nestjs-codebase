import { IsNotEmpty, IsString } from "class-validator";

export class AuthenticateDto {
    @IsString({ message: "Token must be a string" })
    @IsNotEmpty({ message: "Token should not be empty" })
    token: string;
}