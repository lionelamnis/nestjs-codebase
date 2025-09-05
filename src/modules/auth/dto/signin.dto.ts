import { IsEmail, IsNotEmpty, IsString, Matches } from "class-validator";

export class SignInDto {
    @IsString({ message: "Token must be a string" })
    @IsNotEmpty({ message: "Token should not be empty" })
    token: string;

    @IsNotEmpty({ message: "Email must be a string" })
    // @Matches(/^[\w.+-]+@gmail\.com$/, { message: 'Only gmail' })
    email: string;
}

export class SignUpDto {
    @IsString({ message: "Token must be a string" })
    @IsNotEmpty({ message: "Token should not be empty" })
    token: string;

    @IsNotEmpty({ message: "Email must be a string" })
    @Matches(/^[\w.+-]+@gmail\.com$/, { message: 'Only gmail' })
    email: string;
}