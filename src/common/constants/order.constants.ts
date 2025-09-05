export const ORDER_SIDE = {
    BUY: 'BUY',
    SELL: 'SELL'
} as const;

export type OrderSide = typeof ORDER_SIDE[keyof typeof ORDER_SIDE];


export const TIF = {
    GTC: 'GTC', // Good till cancelled - Lệnh tồn tại cho tới khi khớp hoặc bị hủy
    IOC: 'IOC', // Immediate or cancel - Khớp ngay phần có thể, phần còn lại bị hủy
    FOK: 'FOK', // Fill or Kill - Hoặc khớp toàn bộ ngay lập tức, hoặc hủy luôn
    GTD: 'GTD' // Good Till Date - Lệnh tồn tại tới thời điểm cụ thể rồi hủy
}

export type Tif = typeof TIF[keyof typeof TIF];

export const STOPLOST_TYPE = {
    STOP: 'STOP', // for stop limit
    STOP_MARKET: 'STOP_MARKET' // for stop market
}

export const TAKE_PROFIT_TYPE = {
    TAKE_PROFIT: 'TAKE_PROFIT', // FOR TP limit
    TAKE_PROFIT_MARKET: 'TAKE_PROFIT_MARKET' // FOR TP MARKET
}

export const MARGIN_TYPE = {
    CROSS: 'CROSS',
    ISOLATED: 'ISOLATED'
}

export const ORDER_TYPE = {
    LIMIT: 'LIMIT',
    MARKET: 'MARKET',
    // Stop Orders
    STOP: 'STOP',                             // Stop-limit order - becomes limit order when stop price is reached
    STOP_MARKET: 'STOP_MARKET',               // Stop-market order - becomes market order when stop price is reached
    // Advanced Order Types
    TRAILING_STOP_MARKET: 'TRAILING_STOP_MARKET', // Trailing stop market order - stop price adjusts with favorable price movement

    // Conditional Orders (some exchanges)
    LIMIT_MAKER: 'LIMIT_MAKER',               // Limit order that will only execute as maker (post-only)
}

export const POSITION_SIDE = {
    BOTH: 'BOTH',
    LONG: 'LONG',
    SHORT: 'SHORT'
}