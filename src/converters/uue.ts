import { Converter } from './manager';

export class UueEncodeConverter implements Converter {
    name = "UUE Encode";
    description = "Encode text to UUEncoded format";
    category = "Encoding";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        const buffer = Buffer.from(text);
        let output = "begin 644 data.txt\n";

        for (let i = 0; i < buffer.length; i += 45) {
            const chunk = buffer.slice(i, i + 45);
            output += String.fromCharCode(chunk.length + 32);

            for (let j = 0; j < chunk.length; j += 3) {
                const b1 = chunk[j];
                const b2 = (j + 1 < chunk.length) ? chunk[j + 1] : 0;
                const b3 = (j + 2 < chunk.length) ? chunk[j + 2] : 0;

                const c1 = b1 >> 2;
                const c2 = ((b1 & 0x03) << 4) | (b2 >> 4);
                const c3 = ((b2 & 0x0F) << 2) | (b3 >> 6);
                const c4 = b3 & 0x3F;

                output += String.fromCharCode((c1 & 0x3F) + 32);
                output += String.fromCharCode((c2 & 0x3F) + 32);
                output += String.fromCharCode((c3 & 0x3F) + 32);
                output += String.fromCharCode((c4 & 0x3F) + 32);
            }
            output += "\n";
        }

        output += "`\nend";
        return output;
    }
}

export class UueDecodeConverter implements Converter {
    name = "UUE Decode";
    description = "Decode UUEncoded text";
    category = "Encoding";

    canConvert(text: string): boolean {
        return text.startsWith("begin ");
    }

    convert(text: string): string {
        const lines = text.split('\n');
        let output = Buffer.alloc(0);

        for (const line of lines) {
            if (line.startsWith("begin ") || line === "end" || line === '`' || line.trim() === '') continue;

            // Length character
            const len = (line.charCodeAt(0) - 32) & 0x3F;
            if (len === 0) continue;

            const data = Buffer.alloc(len);
            let dataIdx = 0;

            for (let i = 1; i < line.length; i += 4) {
                if (dataIdx >= len) break;

                const c1 = (line.charCodeAt(i) - 32) & 0x3F;
                const c2 = (line.charCodeAt(i + 1) - 32) & 0x3F;
                const c3 = (line.charCodeAt(i + 2) - 32) & 0x3F;
                const c4 = (line.charCodeAt(i + 3) - 32) & 0x3F;

                data[dataIdx++] = (c1 << 2) | ((c2 >> 4) & 0x3);
                if (dataIdx < len) data[dataIdx++] = ((c2 << 4) & 0xF0) | ((c3 >> 2) & 0xF);
                if (dataIdx < len) data[dataIdx++] = ((c3 << 6) & 0xC0) | c4;
            }
            output = Buffer.concat([output, data] as any);
        }

        return output.toString('utf-8'); // Assuming text content, or we could return hex
    }
}
