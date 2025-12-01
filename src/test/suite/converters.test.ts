import * as assert from 'assert';
import { manager } from '../../converters/manager';
import { Base64EncodeConverter, Base64DecodeConverter } from '../../converters/base64';
import { Rot13Converter } from '../../converters/simple';
import { Md5Converter } from '../../converters/crypto';

suite('Converter Test Suite', () => {
    test('Base64 Encode', () => {
        const converter = new Base64EncodeConverter();
        assert.strictEqual(converter.convert('Hello'), 'SGVsbG8=');
    });

    test('Base64 Decode', () => {
        const converter = new Base64DecodeConverter();
        assert.strictEqual(converter.convert('SGVsbG8='), 'Hello');
    });

    test('ROT13', () => {
        const converter = new Rot13Converter();
        assert.strictEqual(converter.convert('Hello'), 'Uryyb');
        assert.strictEqual(converter.convert('Uryyb'), 'Hello');
    });

    test('MD5 Hash', () => {
        const converter = new Md5Converter();
        // MD5("Hello") = 8b1a9953c4611296a827abf8c47804d7
        assert.strictEqual(converter.convert('Hello'), '8b1a9953c4611296a827abf8c47804d7');
    });

    test('Manager Detection', () => {
        manager.register(new Base64DecodeConverter());
        const converters = manager.detect('SGVsbG8=');
        const names = converters.map(c => c.name);
        assert.ok(names.includes('Base64 Decode'));
    });
});
