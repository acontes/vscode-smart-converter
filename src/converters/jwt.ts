import { Converter } from './manager';

export class JwtDecodeConverter implements Converter {
    name = "JWT Decode";
    description = "Decode JWT Token (Header & Payload)";
    category = "Format";

    canConvert(text: string): boolean {
        const parts = text.split('.');
        return parts.length === 3;
    }

    convert(text: string): string {
        try {
            const parts = text.split('.');
            const header = JSON.parse(Buffer.from(parts[0], 'base64').toString('utf-8'));
            const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf-8'));

            return `Header:\n${JSON.stringify(header, null, 2)}\n\nPayload:\n${JSON.stringify(payload, null, 2)}`;
        } catch (e) {
            return "Invalid JWT";
        }
    }
}
