import { Converter } from './manager';

export class Base64EncodeConverter implements Converter {
    name = "Base64 Encode";
    description = "Encode text to Base64";
    category = "Encoding";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return Buffer.from(text).toString('base64');
    }
}

export class Base64DecodeConverter implements Converter {
    name = "Base64 Decode";
    description = "Decode Base64 to text";
    category = "Encoding";

    canConvert(text: string): boolean {
        const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
        if (text.length === 0 || text.length % 4 !== 0 || !base64Regex.test(text)) {
            return false;
        }

        // Heuristic: If it looks like a plain word (no special chars), ignore it unless it's long
        if (!/[+/=]/.test(text) && text.length < 20) {
            return false;
        }

        try {
            const decoded = Buffer.from(text, 'base64').toString('utf-8');
            // Check if decoded text is mostly printable (allow some control chars like \n, \t)
            // This prevents decoding random binary data as text
            return /^[\x20-\x7E\n\r\t]*$/.test(decoded);
        } catch {
            return false;
        }
    }

    convert(text: string): string {
        return Buffer.from(text, 'base64').toString('utf-8');
    }
}
