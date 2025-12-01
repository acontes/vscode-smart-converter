import { Converter } from './manager';

export class HexToDecimalConverter implements Converter {
    name = "Hex to Decimal";
    description = "Convert Hexadecimal to Decimal";
    category = "Number";

    canConvert(text: string): boolean {
        return /^[0-9A-Fa-f]+$/.test(text);
    }

    convert(text: string): string {
        return parseInt(text, 16).toString();
    }
}

export class DecimalToHexConverter implements Converter {
    name = "Decimal to Hex";
    description = "Convert Decimal to Hexadecimal";
    category = "Number";

    canConvert(text: string): boolean {
        return /^[0-9]+$/.test(text);
    }

    convert(text: string): string {
        return parseInt(text).toString(16).toUpperCase();
    }
}

export class BinaryToDecimalConverter implements Converter {
    name = "Binary to Decimal";
    description = "Convert Binary to Decimal";
    category = "Number";

    canConvert(text: string): boolean {
        return /^[01]+$/.test(text);
    }

    convert(text: string): string {
        return parseInt(text, 2).toString();
    }
}

export class DecimalToBinaryConverter implements Converter {
    name = "Decimal to Binary";
    description = "Convert Decimal to Binary";
    category = "Number";

    canConvert(text: string): boolean {
        return /^[0-9]+$/.test(text);
    }

    convert(text: string): string {
        return parseInt(text).toString(2);
    }
}
