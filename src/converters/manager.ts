export interface Converter {
    name: string;
    description: string;
    category: string;
    outputLanguage?: string;
    canConvert(text: string): boolean;
    convert(text: string): Promise<string> | string;
}

export class ConverterManager {
    private converters: Converter[] = [];

    register(converter: Converter) {
        this.converters.push(converter);
    }

    getConverters(): Converter[] {
        return this.converters;
    }

    detect(text: string): Converter[] {
        return this.converters.filter(c => c.canConvert(text));
    }

    getConverter(name: string): Converter | undefined {
        return this.converters.find(c => c.name === name);
    }
}

export const manager = new ConverterManager();
