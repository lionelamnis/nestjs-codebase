import { Body, Controller, Get, Post, Query, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { BaseDto } from "../binance_future/dto/base.dto";
import { AccountPorfolioService } from "./account.service";
import { CloseAPositionDto, CloseBaseDto, CloseOrderDto, ClosePositionDto, ReversePosition } from "./dto/close-order.dto";

@UseGuards(JwtAuthGuard)
@Controller('account/porfolio')
export class AccountPorfolioController {

    constructor(
        private accountPorfolio: AccountPorfolioService
    ) {

    }

    @Get('heath')
    heath() {
        return true;
    }

    @Get("get_open_positions")
    async getOpenPositions(@Query() dto: BaseDto, @Req() req) {
        const userId = req.user.user_id;

        return await this.accountPorfolio.getOpenPositions(userId, dto.keyId);
    }

    @Post("close_position")
    async closePosition(@Body() dto: ClosePositionDto, @Req() req) {
        const userId = req.user.user_id;
        return await this.accountPorfolio.closePosition({ ...dto, userId });
    }

    @Post("close_all_position")
    async closeAllPositions(@Body() dto: BaseDto, @Req() req) {
        const userId = req.user.user_id;
        return await this.accountPorfolio.closeAllPositions(userId, dto.keyId);
    }

    @Get("get_all_orders")
    async getAllOrders(@Query() dto: BaseDto, @Req() req) {
        const userId = req.user.user_id;
        return await this.accountPorfolio.getOpenOrders(userId, dto.keyId);
    }

    @Post("close_order")
    async closeOrder(@Body() dto: CloseOrderDto, @Req() req) {
        const userId = req.user.user_id;
        return await this.accountPorfolio.closeOrder({ ...dto, userId });
    }

    @Post("close_all_order")
    async closeAllOrder(@Body() dto: CloseBaseDto, @Req() req) {
        const userId = req.user.user_id;
        return await this.accountPorfolio.closeAllOrder(userId, dto.keyId);
    }

    @Post("close_position_by_symbol")
    async closePositionBySymbol(@Body() dto: CloseAPositionDto, @Req() req) {
        const userId = req.user.user_id;
        return await this.accountPorfolio.closePositionBySymbol({ ...dto, userId });
    }

    @Post("reverse_position")
    async reversePosition(@Body() dto: ReversePosition, @Req() req) {
        const userId = req.user.user_id;
        return await this.accountPorfolio.reversePosition({ ...dto, userId });
    }
}