import { Converter } from './manager';
import * as forge from 'node-forge';

export class X509DecodeConverter implements Converter {
    name = "X509 Certificate Decode";
    description = "Decode X509 Certificate details";
    category = "Format";

    canConvert(text: string): boolean {
        return /-----BEGIN CERTIFICATE-----/.test(text) && /-----END CERTIFICATE-----/.test(text);
    }

    convert(text: string): string {
        try {
            const cert = forge.pki.certificateFromPem(text);

            let output = `Subject: ${this.objToString(cert.subject.attributes)}\n`;
            output += `Issuer: ${this.objToString(cert.issuer.attributes)}\n`;
            output += `Valid From: ${cert.validity.notBefore}\n`;
            output += `Valid To: ${cert.validity.notAfter}\n`;
            output += `Serial Number: ${cert.serialNumber}\n`;
            output += `Signature Algorithm: ${forge.pki.oids[cert.signatureOid] || cert.signatureOid}\n`;

            return output;
        } catch (e: any) {
            return `Error parsing certificate: ${e.message}`;
        }
    }

    private objToString(attrs: any[]): string {
        return attrs.map(attr => {
            return `${attr.shortName || attr.name}=${attr.value}`;
        }).join(', ');
    }
}

export class CSRDecodeConverter implements Converter {
    name = "CSR Decode";
    description = "Decode Certificate Signing Request";
    category = "Format";

    canConvert(text: string): boolean {
        return /-----BEGIN CERTIFICATE REQUEST-----/.test(text) && /-----END CERTIFICATE REQUEST-----/.test(text);
    }

    convert(text: string): string {
        try {
            const csr = forge.pki.certificationRequestFromPem(text);
            return `Subject: ${this.objToString(csr.subject.attributes)}\n`;
        } catch (e: any) {
            return `Error parsing CSR: ${e.message}`;
        }
    }

    private objToString(attrs: any[]): string {
        return attrs.map(attr => {
            return `${attr.shortName || attr.name}=${attr.value}`;
        }).join(', ');
    }
}
