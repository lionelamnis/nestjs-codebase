import * as crypto from 'crypto';

export interface EncryptedData {
    encrypted: string;
    iv: string;
    tag: string;
    salt: string;
}

export interface EncryptedUserSecret {
    encryptedSecret: string; // hex string
    iv: string; // hex string
    tag: string; // hex string
}

/**
 * function to generate a random salt
 * @description Generates a random salt of specified length using Node.js crypto module.
 * @param length 
 * @returns 
 */
export function generateSalt(length: number = 16): string {
    return crypto.randomBytes(length).toString('hex');
}

/**
 * function to derive a key from a secret
 * @description Derives a key from a given secret using PBKDF2.
 * @param secret 
 * @returns 
 */
export function deriveKey(secret: string, salt: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
        crypto.pbkdf2(secret, salt, 100_000, 32, 'sha512', (err, derivedKey) => {
            if (err) {
                return reject(err);
            }
            resolve(derivedKey);
        });
    })
}

/**
 * 
 * @param privateKey 
 * @param secret 
 * @returns 
 */
export async function encryptPrivateKey(privateKey: string, secret: string): Promise<EncryptedData> {
    const salt = generateSalt();
    const key = await deriveKey(secret, salt);
    const iv = crypto.randomBytes(12); // IV 12 bytes cho GCM

    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    let encrypted = cipher.update(privateKey, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const tag = cipher.getAuthTag();

    return {
        encrypted,
        iv: iv.toString('hex'),
        tag: tag.toString('hex'),
        salt
    };
}

/**
 * 
 * @param encryptedData 
 * @param secret 
 * @returns 
 */
export async function decryptPrivateKey(encryptedData: EncryptedData, secret: string): Promise<string> {
    const { encrypted, iv, tag, salt } = encryptedData;
    const key = await deriveKey(secret, salt);
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'hex'));

    decipher.setAuthTag(Buffer.from(tag, 'hex'));

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
}

export function createUserSecret(): {
    userSecret: string;
    encryptedData: EncryptedUserSecret;
} {
    const userSecret = crypto.randomBytes(32).toString('hex');

    const masterKeyHex = process.env.APP_MASTER_KEY;
    if (!masterKeyHex) {
        throw new Error('APP_MASTER_KEY is not defined in environment variables');
    }

    const masterKey = Buffer.from(masterKeyHex, 'hex');
    const iv = crypto.randomBytes(12);

    const cipher = crypto.createCipheriv('aes-256-gcm', masterKey, iv);
    let encrypted = cipher.update(userSecret, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    const tag = cipher.getAuthTag();

    return {
        userSecret,
        encryptedData: {
            encryptedSecret: encrypted,
            iv: iv.toString('hex'),
            tag: tag.toString('hex'),
        }
    };
}

/**
 * Giải mã userSecret từ dữ liệu lưu trong DB
 */
export function decryptUserSecret(encryptedData: EncryptedUserSecret): string {
    const { encryptedSecret, iv, tag } = encryptedData;

    const masterKeyHex = process.env.APP_MASTER_KEY;
    if (!masterKeyHex) {
        throw new Error('APP_MASTER_KEY is not defined in environment variables');
    }

    const masterKey = Buffer.from(masterKeyHex, 'hex');
    const decipher = crypto.createDecipheriv(
        'aes-256-gcm',
        masterKey,
        Buffer.from(iv, 'hex')
    );

    decipher.setAuthTag(Buffer.from(tag, 'hex'));

    let decrypted = decipher.update(encryptedSecret, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
}