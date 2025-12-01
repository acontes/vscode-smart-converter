import { Converter } from './manager';

export class Rot13Converter implements Converter {
    name = "ROT13";
    description = "Rotate characters by 13 positions";
    category = "Cryptography";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return text.replace(/[a-zA-Z]/g, function (char) {
            const code = char.charCodeAt(0);
            const limit = char <= "Z" ? 90 : 122;
            const newCode = code + 13;
            return String.fromCharCode(newCode <= limit ? newCode : newCode - 26);
        });
    }
}

export class ReverseStringConverter implements Converter {
    name = "Reverse String";
    description = "Reverse the input string";
    category = "String";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return text.split("").reverse().join("");
    }
}

export class LeetSpeakConverter implements Converter {
    name = "Leet Speak";
    description = "Convert text to Leet Speak (1337)";
    category = "String";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        const map: { [key: string]: string } = {
            'a': '4', 'A': '4',
            'e': '3', 'E': '3',
            'g': '6', 'G': '6',
            'i': '1', 'I': '1',
            'o': '0', 'O': '0',
            's': '5', 'S': '5',
            't': '7', 'T': '7',
            'l': '1', 'L': '1',
            'z': '2', 'Z': '2'
        };
        return text.split('').map(char => map[char] || char).join('');
    }
}
