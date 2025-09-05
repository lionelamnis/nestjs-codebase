import { decryptUserSecret, EncryptedData, EncryptedUserSecret, decryptPrivateKey as decryptPrivateKeyUtil, } from "./crypto/crypto.util";

/**
    * Giải mã secret từ dữ liệu lưu trong DB
    * @param secretString 
    * @returns 
    */
export async function decryptSecret(secretString: string): Promise<string> {
    const encryptedData: EncryptedUserSecret = JSON.parse(secretString);
    const userSecret = await decryptUserSecret(encryptedData);
    return userSecret;
}

export async function decryptPrivateKey(encryptedData: string, userSecret: string): Promise<string> {
    const data: EncryptedData = JSON.parse(encryptedData);
    const privateKey = await decryptPrivateKeyUtil(data, userSecret);
    return privateKey;
}
