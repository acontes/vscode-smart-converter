import { Converter } from './manager';
import * as xml2js from 'xml2js';
import * as yaml from 'js-yaml';

export class XmlToJsonConverter implements Converter {
    name = "XML to JSON";
    description = "Convert XML to JSON";
    category = "Data Format";
    outputLanguage = "json";

    canConvert(text: string): boolean {
        const trimmed = text.trim();
        return trimmed.startsWith('<') && trimmed.endsWith('>') && !trimmed.startsWith('<!DOCTYPE html');
    }

    async convert(text: string): Promise<string> {
        const parser = new xml2js.Parser({ explicitArray: false });
        const result = await parser.parseStringPromise(text);
        return JSON.stringify(result, null, 2);
    }
}

export class JsonToXmlConverter implements Converter {
    name = "JSON to XML";
    description = "Convert JSON to XML";
    category = "Data Format";
    outputLanguage = "xml";

    canConvert(text: string): boolean {
        const trimmed = text.trim();
        if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
            return false;
        }
        try {
            JSON.parse(text);
            return true;
        } catch {
            return false;
        }
    }

    convert(text: string): string {
        const obj = JSON.parse(text);
        const builder = new xml2js.Builder();
        return builder.buildObject(obj);
    }
}

export class JsonToYamlConverter implements Converter {
    name = "JSON to YAML";
    description = "Convert JSON to YAML";
    category = "Data Format";
    outputLanguage = "yaml";

    canConvert(text: string): boolean {
        const trimmed = text.trim();
        if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
            return false;
        }
        try {
            JSON.parse(text);
            return true;
        } catch {
            return false;
        }
    }

    convert(text: string): string {
        const obj = JSON.parse(text);
        return yaml.dump(obj);
    }
}

export class YamlToJsonConverter implements Converter {
    name = "YAML to JSON";
    description = "Convert YAML to JSON";
    category = "Data Format";
    outputLanguage = "json";

    canConvert(text: string): boolean {
        // Heuristic: not JSON/XML but looks structured
        const trimmed = text.trim();
        if (trimmed.startsWith('<') || trimmed.startsWith('{') || trimmed.startsWith('[')) {
            return false;
        }
        // Check for "key: value" pattern at start of line
        return /^[\w-]+:\s.+/m.test(trimmed);
    }

    convert(text: string): string {
        const obj = yaml.load(text);
        return JSON.stringify(obj, null, 2);
    }
}

export class XmlToYamlConverter implements Converter {
    name = "XML to YAML";
    description = "Convert XML to YAML";
    category = "Data Format";
    outputLanguage = "yaml";

    canConvert(text: string): boolean {
        const trimmed = text.trim();
        return trimmed.startsWith('<') && trimmed.endsWith('>') && !trimmed.startsWith('<!DOCTYPE html');
    }

    async convert(text: string): Promise<string> {
        const parser = new xml2js.Parser({ explicitArray: false });
        const result = await parser.parseStringPromise(text);
        return yaml.dump(result);
    }
}

export class YamlToXmlConverter implements Converter {
    name = "YAML to XML";
    description = "Convert YAML to XML";
    category = "Data Format";
    outputLanguage = "xml";

    canConvert(text: string): boolean {
        const trimmed = text.trim();
        if (trimmed.startsWith('<') || trimmed.startsWith('{') || trimmed.startsWith('[')) {
            return false;
        }
        return /^[\w-]+:\s.+/m.test(trimmed);
    }

    convert(text: string): string {
        const obj = yaml.load(text);
        const builder = new xml2js.Builder();
        return builder.buildObject(obj);
    }
}
