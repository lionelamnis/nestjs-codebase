export function maskKey(key: string): string {
    if (!key || key.length <= 4) return key; // quá ngắn thì giữ nguyên
    return key.slice(0, 2) + '*'.repeat(key.length - 4) + key.slice(-2);
}

export function generateClientOrderId(symbol: string, prefix = "TRADEHUB") {
    const date = new Date();
    const timestamp = date.getTime().toString(36); // thời gian -> base36
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    const cleanSymbol = symbol.replace(/[^A-Z]/gi, "").toUpperCase(); // BTCUSDT
    return `${prefix}-${cleanSymbol}-${timestamp}-${randomPart}`;
}