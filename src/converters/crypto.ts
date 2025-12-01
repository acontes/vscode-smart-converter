import { Converter } from './manager';
import * as crypto from 'crypto';

export class Md5Converter implements Converter {
    name = "MD5 Hash";
    description = "Calculate MD5 hash of text";
    category = "Cryptography";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return crypto.createHash('md5').update(text).digest('hex');
    }
}

export class Sha1Converter implements Converter {
    name = "SHA1 Hash";
    description = "Calculate SHA1 hash of text";
    category = "Cryptography";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return crypto.createHash('sha1').update(text).digest('hex');
    }
}

export class Sha256Converter implements Converter {
    name = "SHA256 Hash";
    description = "Calculate SHA256 hash of text";
    category = "Cryptography";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return crypto.createHash('sha256').update(text).digest('hex');
    }
}

export class Sha512Converter implements Converter {
    name = "SHA512 Hash";
    description = "Calculate SHA512 hash of text";
    category = "Cryptography";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return crypto.createHash('sha512').update(text).digest('hex');
    }
}
