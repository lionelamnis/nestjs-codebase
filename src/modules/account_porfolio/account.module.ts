import { Module } from "@nestjs/common";
import { BinanceModule } from "../binance_future/binance.module";
import { AccountPorfolioController } from "./account.controller";
import { AccountPorfolioService } from "./account.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Users } from "../../entities/Users";
import { UserExchangeKey } from "../../entities/UserExchangeKey";

@Module({
    providers: [
        AccountPorfolioService,
        // BaseBinanceServices
    ],
    imports: [
        TypeOrmModule.forFeature([Users, UserExchangeKey]),
    ],
    controllers: [
        AccountPorfolioController
    ],
    exports: []
})
export class AccountPorfolioModule { }
