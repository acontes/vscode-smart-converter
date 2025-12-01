import { Converter } from './manager';

const MORSE_CODE: { [key: string]: string } = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
    'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
    'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
    'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..',
    '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
    '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----',
    ' ': '/'
};

const REVERSE_MORSE: { [key: string]: string } = Object.entries(MORSE_CODE).reduce((acc, [k, v]) => ({ ...acc, [v]: k }), {});

export class MorseEncodeConverter implements Converter {
    name = "Morse Encode";
    description = "Encode text to Morse Code";
    category = "Encoding";

    canConvert(text: string): boolean {
        return /^[A-Z0-9 ]+$/i.test(text);
    }

    convert(text: string): string {
        return text.toUpperCase().split('').map(c => MORSE_CODE[c] || '').join(' ');
    }
}

export class MorseDecodeConverter implements Converter {
    name = "Morse Decode";
    description = "Decode Morse Code to text";
    category = "Encoding";

    canConvert(text: string): boolean {
        return /^[.\- \/]+$/.test(text);
    }

    convert(text: string): string {
        return text.split(' ').map(c => REVERSE_MORSE[c] || '').join('');
    }
}
