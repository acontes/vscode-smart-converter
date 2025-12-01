import * as vscode from 'vscode';
import { manager } from '../converters/manager';

export class SidebarProvider implements vscode.WebviewViewProvider {
    _view?: vscode.WebviewView;

    constructor(private readonly _extensionUri: vscode.Uri) { }

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

        webviewView.webview.onDidReceiveMessage(async (data) => {
            switch (data.type) {
                case 'convert': {
                    const converter = manager.getConverter(data.converter);
                    if (converter) {
                        try {
                            const result = await converter.convert(data.text);
                            webviewView.webview.postMessage({
                                type: 'result',
                                value: result,
                                language: converter.outputLanguage
                            });
                        } catch (e: any) {
                            webviewView.webview.postMessage({ type: 'result', value: `Error: ${e.message}` });
                        }
                    } else {
                        webviewView.webview.postMessage({ type: 'result', value: 'Error: Converter not found' });
                    }
                    break;
                }
                case 'getConverters': {
                    const converters = manager.getConverters().map(c => ({ name: c.name, category: c.category }));
                    webviewView.webview.postMessage({ type: 'converters', value: converters });
                    break;
                }
                case 'openNewFile': {
                    const document = await vscode.workspace.openTextDocument({
                        content: data.text,
                        language: data.language || 'plaintext'
                    });
                    await vscode.window.showTextDocument(document);
                    break;
                }
                case 'openNewFile': {
                    const document = await vscode.workspace.openTextDocument({
                        content: data.text,
                        language: data.language || 'plaintext'
                    });
                    await vscode.window.showTextDocument(document);
                    break;
                }
                case 'smartGuess': {
                    const converters = manager.detect(data.text);
                    webviewView.webview.postMessage({
                        type: 'smartGuessResult',
                        value: converters.map(c => c.name)
                    });
                    break;
                }
            }
        });
    }

    private _getHtmlForWebview(webview: vscode.Webview) {
        const styleResetUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'media', 'reset.css'));
        const styleVSCodeUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'media', 'vscode.css'));

        return `<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>Smart Converter</title>
                <style>
                    body { padding: 10px; font-family: var(--vscode-font-family); }
                    textarea { width: 100%; height: 100px; resize: vertical; margin-bottom: 10px; background: var(--vscode-input-background); color: var(--vscode-input-foreground); border: 1px solid var(--vscode-input-border); }
                    button { width: 100%; padding: 8px; background: var(--vscode-button-background); color: var(--vscode-button-foreground); border: none; cursor: pointer; }
                    button:hover { background: var(--vscode-button-hoverBackground); }
                    .label { font-weight: bold; margin-bottom: 5px; display: block; }
                    
                    /* Custom Combobox Styles */
                    .combobox-container { position: relative; margin-bottom: 10px; }
                    .combobox-input { width: 100%; padding: 5px; padding-right: 25px; background: var(--vscode-dropdown-background); color: var(--vscode-dropdown-foreground); border: 1px solid var(--vscode-dropdown-border); box-sizing: border-box; }
                    .clear-search-icon {
                        position: absolute;
                        right: 8px;
                        top: 50%;
                        transform: translateY(-50%);
                        cursor: pointer;
                        color: var(--vscode-input-foreground);
                        opacity: 0.6;
                        display: none;
                        font-size: 14px;
                        user-select: none;
                    }
                    .clear-search-icon:hover { opacity: 1; }
                    .combobox-input:not(:placeholder-shown) + .clear-search-icon { display: block; }
                    .combobox-list { 
                        display: none; 
                        position: absolute; 
                        width: 100%; 
                        max-height: 200px; 
                        overflow-y: auto; 
                        background: var(--vscode-dropdown-background); 
                        border: 1px solid var(--vscode-dropdown-border); 
                        z-index: 100; 
                        box-sizing: border-box;
                    }
                    .combobox-list.show { display: block; }
                    .combobox-item { padding: 5px; cursor: pointer; }
                    .combobox-item:hover, .combobox-item.selected { background: var(--vscode-list-hoverBackground); color: var(--vscode-list-hoverForeground); }
                    .combobox-category { padding: 5px; font-weight: bold; background: var(--vscode-sideBar-background); color: var(--vscode-sideBarTitle-foreground); pointer-events: none; }
                </style>
			</head>
			<body>
                <span class="label">Input:</span>
                <textarea id="input" placeholder="Enter text here..."></textarea>
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                    <span class="label" style="margin: 0;">Converter:</span>
                    <button id="smart-guess-btn" title="Smart Guess: Detect format" style="width: auto; padding: 4px; background: transparent; border: 1px solid transparent; border-radius: 3px; display: flex; align-items: center; justify-content: center;">
                        <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM8 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>
                            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                        </svg>
                    </button>
                </div>
                <div class="combobox-container">
                    <input type="text" id="converter-search" class="combobox-input" placeholder="Select or type to search..." autocomplete="off">
                    <span id="clear-search-btn" class="clear-search-icon" title="Clear search">✕</span>
                    <div id="converter-list" class="combobox-list"></div>
                </div>

                <button id="convert-btn">Convert</button>

                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px; margin-bottom: 5px;">
                    <span class="label" style="margin: 0;">Output:</span>
                    <div style="display: flex; gap: 5px;">
                        <button id="clear-btn" title="Clear output" style="width: auto; padding: 4px; background: transparent; border: 1px solid transparent; border-radius: 3px; display: flex; align-items: center; justify-content: center;">
                            <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                                <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                            </svg>
                        </button>
                        <button id="new-file-btn" title="Create new file from output" style="width: auto; padding: 4px; background: transparent; border: 1px solid transparent; border-radius: 3px; display: flex; align-items: center; justify-content: center;">
                            <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                                <path d="M9 1H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6l-5-5zm0 1l4 4H9V2zm4 11H4V3h4v4h4v6z"/>
                                <path d="M11 9H9V7H7v2H5v2h2v2h2v-2h2z"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <textarea id="output" readonly placeholder="Result will appear here..."></textarea>

				<script>
                    const vscode = acquireVsCodeApi();
                    const input = document.getElementById('input');
                    const output = document.getElementById('output');
                    const searchInput = document.getElementById('converter-search');
                    const clearSearchBtn = document.getElementById('clear-search-btn');
                    const list = document.getElementById('converter-list');
                    const btn = document.getElementById('convert-btn');
                    const newFileBtn = document.getElementById('new-file-btn');
                    const clearBtn = document.getElementById('clear-btn');
                    const smartGuessBtn = document.getElementById('smart-guess-btn');

                    let allConverters = [];
                    let selectedConverterName = '';
                    let currentLanguage = '';

                    // Request converters on load
                    vscode.postMessage({ type: 'getConverters' });

                    function renderList(filterText = '') {
                        list.innerHTML = '';
                        const groups = {};
                        const lowerFilter = filterText.toLowerCase();
                        let hasMatch = false;
                        
                        allConverters.forEach(c => {
                            if (c.name.toLowerCase().includes(lowerFilter) || c.category.toLowerCase().includes(lowerFilter)) {
                                if (!groups[c.category]) {
                                    groups[c.category] = [];
                                }
                                groups[c.category].push(c);
                                hasMatch = true;
                            }
                        });

                        if (!hasMatch) {
                            const noResult = document.createElement('div');
                            noResult.className = 'combobox-item';
                            noResult.textContent = 'No converters found';
                            noResult.style.fontStyle = 'italic';
                            list.appendChild(noResult);
                            return;
                        }

                        Object.keys(groups).sort().forEach(category => {
                            const catDiv = document.createElement('div');
                            catDiv.className = 'combobox-category';
                            catDiv.textContent = category;
                            list.appendChild(catDiv);

                            groups[category].sort((a, b) => a.name.localeCompare(b.name)).forEach(c => {
                                const item = document.createElement('div');
                                item.className = 'combobox-item';
                                item.textContent = c.name;
                                item.dataset.value = c.name;
                                item.addEventListener('click', () => {
                                    selectConverter(c.name);
                                });
                                list.appendChild(item);
                            });
                        });
                    }

                    function selectConverter(name) {
                        selectedConverterName = name;
                        searchInput.value = name;
                        list.classList.remove('show');
                    }

                    searchInput.addEventListener('focus', () => {
                        renderList(searchInput.value);
                        list.classList.add('show');
                    });

                    searchInput.addEventListener('input', (e) => {
                        renderList(e.target.value);
                        list.classList.add('show');
                        selectedConverterName = ''; // Reset selection on edit
                    });

                    // Hide list when clicking outside
                    document.addEventListener('click', (e) => {
                        if (!e.target.closest('.combobox-container')) {
                            list.classList.remove('show');
                        }
                    });

                    clearSearchBtn.addEventListener('click', () => {
                        searchInput.value = '';
                        selectedConverterName = '';
                        renderList();
                        searchInput.focus();
                    });

                    searchInput.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter') {
                            // If explicit match or first item in filtered list
                            if (selectedConverterName) {
                                btn.click();
                            } else {
                                // Select first available item
                                const firstItem = list.querySelector('.combobox-item[data-value]');
                                if (firstItem) {
                                    selectConverter(firstItem.dataset.value);
                                    btn.click();
                                }
                            }
                            list.classList.remove('show');
                        }
                    });

                    btn.addEventListener('click', () => {
                        const text = input.value;
                        if (selectedConverterName) {
                            vscode.postMessage({ type: 'convert', text, converter: selectedConverterName });
                        }
                    });

                    newFileBtn.addEventListener('click', () => {
                        const text = output.value;
                        if (text) {
                            vscode.postMessage({ type: 'openNewFile', text, language: currentLanguage });
                        }
                    });

                    clearBtn.addEventListener('click', () => {
                        output.value = '';
                        currentLanguage = '';
                    });

                    smartGuessBtn.addEventListener('click', () => {
                        const text = input.value;
                        if (text) {
                            vscode.postMessage({ type: 'smartGuess', text });
                        }
                    });

                    window.addEventListener('message', event => {
                        const message = event.data;
                        switch (message.type) {
                            case 'converters':
                                allConverters = message.value;
                                renderList();
                                break;
                            case 'result':
                                output.value = message.value;
                                currentLanguage = message.language || '';
                                break;
                            case 'smartGuessResult':
                                const matches = message.value;
                                if (matches.length === 0) {
                                    // No match
                                    searchInput.value = '';
                                    searchInput.placeholder = 'No smart match found';
                                    setTimeout(() => searchInput.placeholder = 'Select or type to search...', 2000);
                                } else if (matches.length === 1) {
                                    // Single match
                                    selectConverter(matches[0]);
                                } else {
                                    // Multiple matches - filter list
                                    // Find common substring for search bar if possible, else just filter
                                    // For now, let's just filter the list visually by updating the render logic
                                    // We can set a temporary filter or just update the search box with the first match's category or something
                                    // User asked to "find a pattern to set in the search bar"
                                    
                                    // Try to find a common word in the matches
                                    const first = matches[0];
                                    const words = first.split(' ');
                                    let pattern = '';
                                    
                                    for (let word of words) {
                                        if (matches.every(m => m.includes(word))) {
                                            pattern = word;
                                            break;
                                        }
                                    }
                                    
                                    if (pattern) {
                                        searchInput.value = pattern;
                                        renderList(pattern);
                                    } else {
                                        // If no common pattern, just show them all by forcing a render of only these
                                        // This is a bit hacky with the current renderList implementation which relies on allConverters
                                        // So let's just set the search input to the first match name to at least show something relevant
                                        searchInput.value = matches[0]; 
                                        renderList(matches[0]);
                                    }
                                    list.classList.add('show');
                                }
                                break;
                        }
                    });
				</script>
			</body>
			</html>`;
    }
}
