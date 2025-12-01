import { Converter } from './manager';

export class StringCaseConverter implements Converter {
    name = "String Case Converter";
    description = "Convert to Camel, Snake, Kebab, Pascal, Constant case";
    category = "String";

    canConvert(text: string): boolean {
        return text.length > 0 && !text.includes('\n');
    }

    convert(text: string): string {
        const words = text.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[\W_]+/g, ' ').trim().split(' ');

        const camel = words.map((w, i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
        const pascal = words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
        const snake = words.map(w => w.toLowerCase()).join('_');
        const kebab = words.map(w => w.toLowerCase()).join('-');
        const constant = words.map(w => w.toUpperCase()).join('_');

        return `Camel: ${camel}\nPascal: ${pascal}\nSnake: ${snake}\nKebab: ${kebab}\nConstant: ${constant}`;
    }
}

export class StringEscapeConverter implements Converter {
    name = "String Escape";
    description = "Escape string for Java/JavaScript";
    category = "String";

    canConvert(text: string): boolean {
        return text.length > 0;
    }

    convert(text: string): string {
        return JSON.stringify(text).slice(1, -1);
    }
}

export class StringUnescapeConverter implements Converter {
    name = "String Unescape";
    description = "Unescape Java/JavaScript string";
    category = "String";

    canConvert(text: string): boolean {
        return text.includes('\\');
    }

    convert(text: string): string {
        try {
            return JSON.parse(`"${text}"`);
        } catch (e) {
            return text; // Fallback if invalid
        }
    }
}
