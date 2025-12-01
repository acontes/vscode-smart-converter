import { Converter } from './manager';

export class TimestampToDateConverter implements Converter {
    name = "Timestamp to Date";
    description = "Convert Unix Timestamp to ISO Date";
    category = "Date & Time";

    canConvert(text: string): boolean {
        return /^\d{10}(\d{3})?$/.test(text);
    }

    convert(text: string): string {
        const timestamp = parseInt(text);
        // Handle seconds vs milliseconds
        const date = new Date(text.length === 10 ? timestamp * 1000 : timestamp);
        return date.toISOString();
    }
}

export class DateToTimestampConverter implements Converter {
    name = "Date to Timestamp";
    description = "Convert ISO Date to Unix Timestamp";
    category = "Date & Time";

    canConvert(text: string): boolean {
        return !isNaN(Date.parse(text));
    }

    convert(text: string): string {
        return Math.floor(new Date(text).getTime() / 1000).toString();
    }
}
