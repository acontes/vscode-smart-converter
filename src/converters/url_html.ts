import { Converter } from './manager';

export class UrlEncodeConverter implements Converter {
    name = "URL Encode";
    description = "Encode text to URL format";
    category = "Encoding";

    canConvert(text: string): boolean {
        // Only suggest encoding if it actually changes the text (has special chars)
        return text.length > 0 && encodeURIComponent(text) !== text;
    }

    convert(text: string): string {
        return encodeURIComponent(text);
    }
}

export class UrlDecodeConverter implements Converter {
    name = "URL Decode";
    description = "Decode URL encoded text";
    category = "Encoding";

    canConvert(text: string): boolean {
        // Check for actual URL encoded pattern %xx
        return /%[0-9A-Fa-f]{2}/.test(text);
    }

    convert(text: string): string {
        return decodeURIComponent(text);
    }
}

export class HtmlEntityEncodeConverter implements Converter {
    name = "HTML Entity Encode";
    description = "Encode text to HTML entities";
    category = "Encoding";
    outputLanguage = "html";

    canConvert(text: string): boolean {
        return /[<>&"']/.test(text);
    }

    convert(text: string): string {
        return text.replace(/[\u00A0-\u9999<>&"']/g, function (i) {
            return '&#' + i.charCodeAt(0) + ';';
        });
    }
}

export class HtmlEntityDecodeConverter implements Converter {
    name = "HTML Entity Decode";
    description = "Decode HTML entities";
    category = "Encoding";
    outputLanguage = "html";

    canConvert(text: string): boolean {
        return /&[^;]+;/.test(text);
    }

    convert(text: string): string {
        return text.replace(/&#(\d+);/g, (match, dec) => {
            return String.fromCharCode(dec);
        }).replace(/&quot;/g, '"')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>');
    }
}
