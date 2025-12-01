# VS Code Smart Converter

**VS Code Smart Converter** is a extension for developers who frequently need to convert, encode, or decode data. It supports a wide range of formats including Base64, JSON, XML, YAML, JWT, and more.

## Features

### 🚀 Smart Detection
- Automatically detects the format of your selected text.
- Suggests the most likely conversions.
- If multiple conversions are possible, it lets you choose.

### ⚡ Quick Sidebar Access
- Dedicated **Smart Convert** sidebar in the Activity Bar.
- **Smart Guess Icon**: Click the magic wand icon to automatically detect the format and filter the list.
- **Searchable Dropdown**: Quickly find the converter you need (e.g., type "base64").
- **Clear Search**: Click the 'X' icon inside the search box to clear the filter.
- **Instant Conversion**: Press Enter to convert immediately.
- **New File Creation**: Open the converted output in a new file with the correct language mode automatically set (e.g., JSON, XML).
- **Clear Output**: Click the trash can icon to clear the output area.

### 🛠 Supported Converters

#### Encoding & Decoding
- **Base64**: Encode and Decode.
- **Base32**: Encode and Decode.
- **URL**: Encode and Decode.
- **HTML Entities**: Encode and Decode.
- **UUE**: Unix-to-Unix Encode and Decode.
- **Morse Code**: Encode and Decode.

#### Data Formats
- **XML** ↔ **JSON**
- **XML** ↔ **YAML**
- **JSON** ↔ **YAML**

#### Cryptography & Security
- **Hashing**: MD5, SHA-1, SHA-256, SHA-512.
- **JWT**: Decode JSON Web Tokens (Header & Payload).
- **X509/PEM**: Decode Certificate and CSR details.

#### Utilities
- **Date & Time**: Timestamp ↔ Date string.
- **Number Base**: Hex ↔ Decimal ↔ Binary.
- **String**: Reverse, ROT13, Leet Speak, Upper/Lower Case, Escape/Unescape.

## Usage

### Method 1: Command Palette (Smart Guess)
1. Select text in your editor (or place cursor anywhere to convert the whole file).
2. Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).
3. Run **Smart Convert Selection**.
4. Choose a converter if prompted.

### Method 2: Sidebar (Manual Selection)
1. Click the **Smart Convert** icon in the Activity Bar.
2. Enter or paste text into the Input box.
3. Select a converter from the list or type to search.
4. Click **Convert** or press **Enter**.
5. View the result in the Output box or click the **New File** icon to open it in an editor.

## Requirements

- VS Code 1.80.0 or higher.

## Extension Settings

This extension currently does not contribute any settings.

## Known Issues

- JWT signature verification is not currently supported (decoding only).

## Release Notes

### 0.0.1
- Initial release with support for Base64, Hex, URL, HTML, JWT, X509, and more.
- Smart detection logic.
- Sidebar UI with search and grouping.
- Data format converters (XML/JSON/YAML).
