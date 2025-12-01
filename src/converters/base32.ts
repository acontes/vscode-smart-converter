import { Converter } from './manager';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export class Base32EncodeConverter implements Converter {
    name = "Base32 Encode";
    description = "Encode text to Base32";
    category = "Encoding";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        let output = '';
        let buffer = 0;
        let bitsLeft = 0;

        for (let i = 0; i < text.length; i++) {
            buffer = (buffer << 8) | text.charCodeAt(i);
            bitsLeft += 8;
            while (bitsLeft >= 5) {
                output += ALPHABET[(buffer >>> (bitsLeft - 5)) & 31];
                bitsLeft -= 5;
            }
        }

        if (bitsLeft > 0) {
            output += ALPHABET[(buffer << (5 - bitsLeft)) & 31];
        }

        while (output.length % 8 !== 0) {
            output += '=';
        }

        return output;
    }
}

export class Base32DecodeConverter implements Converter {
    name = "Base32 Decode";
    description = "Decode Base32 to text";
    category = "Encoding";

    canConvert(text: string): boolean {
        return /^[A-Z2-7=]+$/.test(text) && text.length % 8 === 0;
    }

    convert(text: string): string {
        let output = '';
        let buffer = 0;
        let bitsLeft = 0;
        const cleanText = text.replace(/=/g, '');

        for (let i = 0; i < cleanText.length; i++) {
            const val = ALPHABET.indexOf(cleanText[i]);
            if (val === -1) continue;

            buffer = (buffer << 5) | val;
            bitsLeft += 5;

            if (bitsLeft >= 8) {
                output += String.fromCharCode((buffer >>> (bitsLeft - 8)) & 255);
                bitsLeft -= 8;
            }
        }

        return output;
    }
}
