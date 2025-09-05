import {
    DerivativesTradingUsdsFutures,
    DERIVATIVES_TRADING_USDS_FUTURES_REST_API_TESTNET_URL
} from '@binance/derivatives-trading-usds-futures';
import { BINANCE_KEY } from './config.js';

const configurationRestAPI = {
    apiKey: BINANCE_KEY.API_KEY,
    apiSecret: BINANCE_KEY.SECRET_KEY,
    basePath: DERIVATIVES_TRADING_USDS_FUTURES_REST_API_TESTNET_URL,
};
const client = new DerivativesTradingUsdsFutures({ configurationRestAPI });

export async function allOrders() {
    try {
        const response = await client.restAPI.allOrders({
            symbol: 'BTCUSDT',
        });

        const rateLimits = response.rateLimits;
        console.log('allOrders() rate limits:', rateLimits);

        const data = await response.data();
        console.log('allOrders() response:', data);
    } catch (error) {
        console.error('allOrders() error:', error);
    }
}