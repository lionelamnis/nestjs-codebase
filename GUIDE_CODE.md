# 🚀 Complete Binance Futures Trading Bot

A comprehensive, production-ready trading bot for Binance Futures with advanced features including stop loss, take profit, worker process monitoring, and multiple trading methods.

## ⭐ Features

### 🎯 **Core Trading Features**
- ✅ **Complete SL/TP Management** - Automatic stop loss and take profit orders
- ✅ **Worker Process Support** - Non-blocking order monitoring using worker threads
- ✅ **USDT Amount Trading** - Trade with dollar amounts instead of base asset quantities
- ✅ **Risk Management** - Position sizing based on risk amount in USDT
- ✅ **Multiple Order Types** - Stop limit vs stop market orders
- ✅ **Concurrent Orders** - Handle multiple orders simultaneously
- ✅ **Real-time Monitoring** - Live progress updates and order status tracking

### 🛡️ **Safety & Reliability**
- ✅ **Comprehensive Error Handling** - Robust error recovery and validation
- ✅ **Timestamp Synchronization** - Automatic time sync with Binance servers
- ✅ **Order Validation** - Price, quantity, and parameter validation
- ✅ **Fault Tolerance** - Worker process isolation and automatic recovery
- ✅ **Production Ready** - Tested and optimized for live trading

## 📦 Installation

1. **Clone or download the files**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure your API keys in `config.js`:**
   ```javascript
   export const BINANCE_KEY = {
       API_KEY: 'your_testnet_api_key_here',
       SECRET_KEY: 'your_testnet_secret_key_here'
   };
   ```

## 🔑 Getting API Keys

1. Go to [Binance Testnet](https://testnet.binancefuture.com/)
2. Sign up/login with your GitHub account
3. Generate API keys in the API section
4. Enable futures trading permissions
5. Add keys to `config.js`

## 🚀 Quick Start

### Basic Usage

```javascript
import BinanceFutures from './binance_futures.js';

const binance = new BinanceFutures();

// Test connection
await binance.testConnection();

// Simple buy order with SL/TP
const result = await binance.placeBuyLimitWithSLTP({
    symbol: 'BTCUSDT',
    quantity: 0.001,                // 0.001 BTC
    price: 50000,                   // Entry price
    stopLossPrice: 49000,           // Stop loss
    takeProfitPrice: 52000          // Take profit
});
```

### USDT Amount Trading

```javascript
// Spend exactly $100 USDT
const result = await binance.placeBuyLimitWithSLTPByUSDT({
    symbol: 'BTCUSDT',
    quoteAmount: 100,               // Spend $100
    price: 50000,
    stopLossPrice: 49000,
    takeProfitPrice: 52000
});
```

### Risk Management

```javascript
// Risk only $25 regardless of position size
const result = await binance.placeLimitOrderWithRiskManagement({
    symbol: 'BTCUSDT',
    side: 'BUY',
    riskAmountUSDT: 25,             // Only risk $25
    entryPrice: 50000,
    stopLossPrice: 49000,           // 2% stop loss
    takeProfitPrice: 52500          // 5% take profit (2.5:1 R:R)
});
```

### Worker Process (Non-blocking)

```javascript
// Use worker process for monitoring
const result = await binance.placeBuyLimitWithSLTP({
    symbol: 'BTCUSDT',
    quantity: 0.001,
    price: 50000,
    stopLossPrice: 49000,
    takeProfitPrice: 52000,
    useWorker: true,                // Enable worker process
    onProgress: (eventType, data) => {
        console.log(`Progress: ${eventType}`, data);
    }
});
```

## 📚 Complete API Reference

### Main Trading Methods

#### `placeLimitOrderWithSLTP(params)`
Main function for placing limit orders with stop loss and take profit.

**Parameters:**
```javascript
{
    // Required
    symbol: 'BTCUSDT',              // Trading pair
    side: 'BUY',                    // 'BUY' or 'SELL'
    quantity: 0.001,                // Order quantity
    price: 50000,                   // Entry price
    stopLossPrice: 49000,           // Stop loss trigger price
    takeProfitPrice: 52000,         // Take profit trigger price
    
    // Optional - Order Configuration
    timeInForce: 'GTC',             // 'GTC', 'IOC', 'FOK'
    reduceOnly: false,              // Only reduce position
    postOnly: false,                // Post-only order
    newClientOrderId: 'custom_id',  // Custom order ID
    
    // Optional - SL/TP Configuration
    stopLossType: 'STOP',           // 'STOP' or 'STOP_MARKET'
    takeProfitType: 'TAKE_PROFIT',  // 'TAKE_PROFIT' or 'TAKE_PROFIT_MARKET'
    stopLossLimitPrice: 48950,      // Custom limit price for SL
    takeProfitLimitPrice: 51950,    // Custom limit price for TP
    slClientOrderId: 'sl_id',       // Custom SL order ID
    tpClientOrderId: 'tp_id',       // Custom TP order ID
    
    // Optional - Execution Configuration
    waitForFill: true,              // Wait for main order to fill
    fillTimeout: 300000,            // Timeout for order fill (5 min)
    monitorBrackets: true,          // Monitor SL/TP orders
    maxMonitorTime: 86400000,       // Max monitoring time (24 hours)
    
    // Optional - Worker Configuration
    useWorker: false,               // Use worker process
    onProgress: (type, data) => {}  // Progress callback function
}
```

#### `placeLimitOrderWithSLTPByQuote(params)`
Trade using quote asset (USDT) amount instead of base asset quantity.

```javascript
{
    symbol: 'BTCUSDT',
    side: 'BUY',
    quoteAmount: 100,               // Spend 100 USDT
    price: 50000,
    stopLossPrice: 49000,
    takeProfitPrice: 52000
    // ... all other params same as above
}
```

#### `placeLimitOrderWithRiskManagement(params)`
Position sizing based on risk amount in USDT.

```javascript
{
    symbol: 'BTCUSDT',
    side: 'BUY',
    riskAmountUSDT: 25,             // Risk amount in USDT
    entryPrice: 50000,
    stopLossPrice: 49000,
    takeProfitPrice: 52000,
    leverage: 1                     // Leverage multiplier
    // ... other params
}
```

### Helper Methods

#### Quick Entry Methods
```javascript
// Buy orders
await binance.placeBuyLimitWithSLTP(params)
await binance.placeBuyLimitWithSLTPByUSDT(params)

// Sell orders  
await binance.placeSellLimitWithSLTP(params)
await binance.placeSellLimitWithSLTPByUSDT(params)

// Order type variations
await binance.placeLimitOrderWithStopMarket(params)     // Use market stops
await binance.placeLimitOrderWithMixedStops(params)     // Mixed stop types
```

#### Account & Market Data
```javascript
// Account information
const balance = await binance.getBalance()
const positions = await binance.getPositions()
const assetBalance = await binance.getAssetBalance('USDT')

// Market data
const price = await binance.getMarketPrice('BTCUSDT')
const symbolInfo = await binance.getSymbolInfo('BTCUSDT')

// Connection
const connected = await binance.testConnection()
```

#### Order Management
```javascript
// Order operations
const status = await binance.getOrderStatus('BTCUSDT', orderId)
await binance.cancelOrder('BTCUSDT', orderId)
await binance.cancelAllOrdersForSymbol('BTCUSDT')

// Individual SL/TP orders
const slOrder = await binance.placeStopLossOrder(symbol, side, quantity, stopPrice, options)
const tpOrder = await binance.placeTakeProfitOrder(symbol, side, quantity, targetPrice, options)
```

## 🎛️ Configuration Options

### Order Types

| Parameter | Options | Description |
|-----------|---------|-------------|
| `stopLossType` | `'STOP'` (default) | Stop limit order (price protection) |
|               | `'STOP_MARKET'` | Stop market order (guaranteed execution) |
| `takeProfitType` | `'TAKE_PROFIT'` (default) | Take profit limit order |
|                 | `'TAKE_PROFIT_MARKET'` | Take profit market order |

### Worker Process

| Parameter | Default | Description |
|-----------|---------|-------------|
| `useWorker` | `false` | Enable worker process monitoring |
| `onProgress` | `null` | Callback for progress updates |

Progress callback events:
- `'status'` - General status updates
- `'filled'` - Main order filled
- `'brackets_placed'` - SL/TP orders placed
- `'complete'` - Monitoring completed
- `'error'` - Error occurred

## 🧪 Testing & Examples

### Run Tests
```bash
# Test connection and timestamp fix
npm test

# Test basic connection only
npm run test-connection

# Run complete examples
npm start

# Test worker processes
npm run worker-example

# Test USDT amount trading
npm run usdt-example
```

### Example Files
- `final_example.js` - Complete usage examples
- `worker_example.js` - Worker process examples  
- `usdt_amount_example.js` - USDT trading examples
- `timestamp_fix_test.js` - Connection testing

## 🏭 Production Usage

### Basic Production Bot
```javascript
import BinanceFutures from './binance_futures.js';

const binance = new BinanceFutures();

// Production configuration
const config = {
    symbol: 'BTCUSDT',
    riskPercentage: 1,              // Risk 1% of account
    rewardRiskRatio: 2,             // 2:1 reward to risk
    useWorker: true,                // Always use workers
    stopLossType: 'STOP_MARKET',    // Guaranteed execution
    takeProfitType: 'TAKE_PROFIT_MARKET'
};

// Get account balance
const balance = await binance.getBalance();
const riskAmount = balance.totalAvailableBalance * (config.riskPercentage / 100);

// Place trade with risk management
const result = await binance.placeLimitOrderWithRiskManagement({
    symbol: config.symbol,
    side: 'BUY',
    riskAmountUSDT: riskAmount,
    entryPrice: 50000,
    stopLossPrice: 49000,
    takeProfitPrice: 52000,
    useWorker: config.useWorker,
    stopLossType: config.stopLossType,
    takeProfitType: config.takeProfitType,
    onProgress: (eventType, data) => {
        console.log(`Trade Progress: ${eventType}`);
        // Add your logging/notification logic here
    }
});
```

### Multiple Concurrent Orders
```javascript
// Place multiple orders simultaneously
const orders = [
    { symbol: 'BTCUSDT', quoteAmount: 100, price: 50000 },
    { symbol: 'ETHUSDT', quoteAmount: 100, price: 3000 },
    { symbol: 'ADAUSDT', quoteAmount: 50, price: 0.50 }
];

const orderPromises = orders.map(order => 
    binance.placeBuyLimitWithSLTPByUSDT({
        ...order,
        stopLossPrice: order.price * 0.98,
        takeProfitPrice: order.price * 1.04,
        useWorker: true
    })
);

const results = await Promise.all(orderPromises);
```

## 🔧 Advanced Configuration

### Worker Process Settings
```javascript
import { orderMonitor } from './order_monitor_worker.js';

// Configure worker limits
orderMonitor.maxWorkers = 5;        // Max concurrent workers

// Shutdown workers when done
await orderMonitor.shutdown();
```

### Error Handling
```javascript
try {
    const result = await binance.placeBuyLimitWithSLTP({
        // ... parameters
    });
} catch (error) {
    if (error.message.includes('Insufficient balance')) {
        console.log('Not enough balance for trade');
    } else if (error.message.includes('MIN_NOTIONAL')) {
        console.log('Order too small');
    } else {
        console.error('Unexpected error:', error.message);
    }
}
```

## 🚨 Important Notes

### Security
- ⚠️ **Use Testnet First** - Always test with testnet before live trading
- ⚠️ **API Key Security** - Never commit API keys to version control
- ⚠️ **IP Whitelisting** - Enable IP restrictions on your API keys
- ⚠️ **Permissions** - Only enable required permissions (futures trading)

### Trading Risks
- ⚠️ **Risk Management** - Always use stop losses and position sizing
- ⚠️ **Market Conditions** - Be aware of high volatility periods
- ⚠️ **Slippage** - Use appropriate order types for market conditions
- ⚠️ **Testing** - Thoroughly test your strategies before live trading

### Technical
- 🔧 **Node.js Version** - Requires Node.js 18+ for worker threads support
- 🔧 **Memory Usage** - Worker processes use additional memory (~10-20MB each)
- 🔧 **Rate Limits** - Respects Binance API rate limits
- 🔧 **Time Sync** - Automatic time synchronization with Binance servers

## 📈 Performance

### Benchmarks (approximate)
- **Order Placement**: 50-100ms
- **Worker Startup**: 100-200ms  
- **Memory Usage**: 50-100MB base + 10-20MB per worker
- **Concurrent Orders**: Up to 3 simultaneous by default

### Optimization Tips
- Use worker processes for multiple concurrent orders
- Use STOP_MARKET/TAKE_PROFIT_MARKET for guaranteed execution in volatile markets
- Implement proper error handling and retry logic
- Monitor system resources when running multiple bots

## 🛠️ Troubleshooting

### Common Issues

#### Timestamp Errors
```bash
# Test timestamp sync
npm test
```
- Usually caused by system time being out of sync
- Automatic retry with time synchronization

#### Connection Issues
```bash
# Test basic connection
npm run test-connection
```
- Check API credentials
- Verify network connectivity
- Ensure testnet URLs are correct

#### Order Errors
- **MIN_NOTIONAL**: Order value too small
- **LOT_SIZE**: Invalid quantity (check step size)
- **PRICE_FILTER**: Invalid price (check tick size)
- **Insufficient balance**: Not enough funds

#### Worker Issues
- Requires Node.js 18+ for worker threads
- Check memory usage if workers fail to start
- Ensure proper cleanup with `orderMonitor.shutdown()`

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Run the test scripts to identify the problem
3. Review the example files for proper usage
4. Ensure you're using the correct testnet API keys

## ⚖️ License

MIT License - Use at your own risk. This software is for educational purposes. Always test thoroughly before live trading.

---

**🎯 Ready to start trading with advanced stop loss, take profit, and worker process support!**