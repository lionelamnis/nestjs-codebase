import { Injectable } from "@nestjs/common";
import { BaseBinanceService } from "../binance_future/services/base.service";
import { ORDER_TYPE } from "../../common/constants/order.constants";
import { CloseAPositionDto, CloseOrderDto, ClosePositionDto, ReversePosition } from "./dto/close-order.dto";

@Injectable()
export class AccountPorfolioService extends BaseBinanceService {

    /**
     * 
     * @param userId 
     * @param keyId 
     * @returns 
     */
    async getOpenPositions(userId: number, keyId: number) {
        const adapter = await this.createPorfolioAdapter(userId, keyId);
        return await adapter.getPositionsWithSides();
    }

    /**
     * 
     * @param userId 
     * @param keyId 
     */
    async closePosition(dto: ClosePositionDto & { userId: number }) {
        try {
            const { userId, keyId, positionSide, symbol, price, type } = dto;
            const adapter = await this.createPorfolioAdapter(userId, keyId);

            if (positionSide && !['LONG', 'SHORT', 'BOTH'].includes(positionSide)) {
                throw new Error(`Invalid positionSide: ${positionSide}`);
            }

            if (type === ORDER_TYPE.LIMIT) {
                if (isNaN(price) || price <= 0)
                    throw new Error("Price must be greater than 0 in LIMIT mode");
                return await adapter.closePositionLimit(symbol, price, positionSide);
            } else {
                return await adapter.closePositionMarket(symbol, positionSide);
            }

        } catch (error) {
            console.error('closePosition error ', error);
            throw error;
        }
    }

    /**
     * 
     * @param userId 
     * @param keyId 
     * @returns 
     */
    async closeAllPositions(userId: number, keyId: number) {
        try {
            const adapter = await this.createPorfolioAdapter(userId, keyId);
            return await adapter.closeAllPositions();
        } catch (error) {
            console.error(`closeAllPositions error: ${error}`);
            throw error;
        }
    }

    /**
     * 
     * @param userId 
     * @param keyId 
     * @returns 
     */
    async getOpenOrders(userId: number, keyId: number, symbol?: string) {
        try {
            const adapter = await this.createPorfolioAdapter(userId, keyId);
            return await adapter.getOpenOrders(symbol);
        } catch (error) {
            console.error(`closeAllPositions error: ${error}`);
            throw error;
        }
    }

    /**
     * 
     * @param userId 
     * @param keyId 
     * @param symbol 
     * @param orderId 
     */
    async closeOrder(dto: CloseOrderDto & { userId: number }) {
        try {
            const { userId, keyId, symbol, orderId } = dto;
            const adapter = await this.createPorfolioAdapter(userId, keyId);
            return await adapter.closeOrder(symbol, orderId);
        } catch (error) {
            console.error(`closeOrder error: ${error}`);
            throw error;
        }
    }

    /**
     * 
     * @param userId 
     * @param keyId 
     * @returns 
     */
    async closeAllOrder(userId: number, keyId: number) {
        try {
            const adapter = await this.createPorfolioAdapter(userId, keyId);
            return await adapter.closeAllOrders();
        } catch (error) {
            console.error(`closeAllOrder error: ${error}`);
            throw error;
        }
    }


    /**
     * 
     * @param userId 
     * @param keyId 
     */
    async closePositionBySymbol(dto: CloseAPositionDto & { userId: number }) {
        try {
            const { userId, keyId, symbol, type, price, positionSide = "BOTH" } = dto;
            const adapter = await this.createPorfolioAdapter(userId, keyId);
            if (type === ORDER_TYPE.LIMIT)
                return await adapter.closePositionLimit(symbol, price, positionSide);
            else
                return await adapter.closePositionMarket(symbol, positionSide);
        } catch (error) {
            console.error(`closePositionBySymbol error: ${error}`);
            throw error;
        }
    }

    async reversePosition(dto: ReversePosition & { userId: number }) {
        try {
            const { symbol, userId, keyId } = dto;
            const adapter = await this.createPorfolioAdapter(userId, keyId);
            return await adapter.reversePosition(symbol);

        } catch (error) {
            console.error(`reverse Position error: ${error}`);
            throw error;
        }
    }

}