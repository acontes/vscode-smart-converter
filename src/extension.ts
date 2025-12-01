import * as vscode from 'vscode';
import { manager } from './converters/manager';
import { Base64EncodeConverter, Base64DecodeConverter } from './converters/base64';
import { UrlEncodeConverter, UrlDecodeConverter, HtmlEntityEncodeConverter, HtmlEntityDecodeConverter } from './converters/url_html';
import { HexToDecimalConverter, DecimalToHexConverter, BinaryToDecimalConverter, DecimalToBinaryConverter } from './converters/number_base';
import { JwtDecodeConverter } from './converters/jwt';
import { X509DecodeConverter, CSRDecodeConverter } from './converters/x509';
import { UueDecodeConverter, UueEncodeConverter } from './converters/uue';
import { Rot13Converter, ReverseStringConverter, LeetSpeakConverter } from './converters/simple';
import { Md5Converter, Sha1Converter, Sha256Converter, Sha512Converter } from './converters/crypto';
import { TimestampToDateConverter, DateToTimestampConverter } from './converters/date';
import { StringCaseConverter, StringEscapeConverter, StringUnescapeConverter } from './converters/string_utils';
import { Base32EncodeConverter, Base32DecodeConverter } from './converters/base32';
import { MorseEncodeConverter, MorseDecodeConverter } from './converters/morse';
import { XmlToJsonConverter, JsonToXmlConverter, JsonToYamlConverter, YamlToJsonConverter, XmlToYamlConverter, YamlToXmlConverter } from './converters/data_format';
import { SidebarProvider } from './ui/sidebarProvider';

// Register all converters
manager.register(new Base64EncodeConverter());
manager.register(new Base64DecodeConverter());
manager.register(new UrlEncodeConverter());
manager.register(new UrlDecodeConverter());
manager.register(new HtmlEntityEncodeConverter());
manager.register(new HtmlEntityDecodeConverter());
manager.register(new HexToDecimalConverter());
manager.register(new DecimalToHexConverter());
manager.register(new BinaryToDecimalConverter());
manager.register(new DecimalToBinaryConverter());
manager.register(new JwtDecodeConverter());
manager.register(new X509DecodeConverter());
manager.register(new CSRDecodeConverter());
manager.register(new UueDecodeConverter());
manager.register(new UueEncodeConverter());
manager.register(new Rot13Converter());
manager.register(new ReverseStringConverter());
manager.register(new LeetSpeakConverter());
manager.register(new Md5Converter());
manager.register(new Sha1Converter());
manager.register(new Sha256Converter());
manager.register(new Sha512Converter());
manager.register(new TimestampToDateConverter());
manager.register(new DateToTimestampConverter());
manager.register(new StringCaseConverter());
manager.register(new StringEscapeConverter());
manager.register(new StringUnescapeConverter());
manager.register(new Base32EncodeConverter());
manager.register(new Base32DecodeConverter());
manager.register(new MorseEncodeConverter());
manager.register(new MorseDecodeConverter());
manager.register(new XmlToJsonConverter());
manager.register(new JsonToXmlConverter());
manager.register(new JsonToYamlConverter());
manager.register(new YamlToJsonConverter());
manager.register(new XmlToYamlConverter());
manager.register(new YamlToXmlConverter());

export function activate(context: vscode.ExtensionContext) {
    console.log('Congratulations, your extension "vscode-convertor" is now active!');

    const sidebarProvider = new SidebarProvider(context.extensionUri);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            "vscode-convertor-sidebar",
            sidebarProvider
        )
    );

    let smartConvertDisposable = vscode.commands.registerCommand('vscode-convertor.smartConvert', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        let selection = editor.selection;
        let text = editor.document.getText(selection);

        if (!text) {
            text = editor.document.getText();
        }

        if (!text) {
            vscode.window.showInformationMessage('File is empty.');
            return;
        }

        const converters = manager.detect(text);

        if (converters.length === 0) {
            vscode.window.showInformationMessage('No suitable converter found for the selected text.');
            return;
        }

        if (converters.length === 1) {
            const result = await converters[0].convert(text);
            showResult(result);
        } else {
            const items = converters.map(c => ({ label: c.name, description: c.description, converter: c }));
            const selected = await vscode.window.showQuickPick(items, { placeHolder: 'Multiple converters detected. Choose one:' });
            if (selected) {
                const result = await selected.converter.convert(text);
                showResult(result);
            }
        }
    });

    let convertSelectionDisposable = vscode.commands.registerCommand('vscode-convertor.convertSelection', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        const selection = editor.selection;
        const text = editor.document.getText(selection);

        if (!text) {
            vscode.window.showInformationMessage('Please select some text to convert.');
            return;
        }

        const items = manager.getConverters().map(c => ({ label: c.name, description: c.description, converter: c }));
        const selected = await vscode.window.showQuickPick(items, { placeHolder: 'Select a converter:' });

        if (selected) {
            const result = await selected.converter.convert(text);
            showResult(result);
        }
    });

    context.subscriptions.push(smartConvertDisposable);
    context.subscriptions.push(convertSelectionDisposable);
}

async function showResult(content: string) {
    const doc = await vscode.workspace.openTextDocument({ content: content, language: 'text' });
    await vscode.window.showTextDocument(doc, { preview: false, viewColumn: vscode.ViewColumn.Beside });
}

export function deactivate() { }
