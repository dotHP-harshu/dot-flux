import * as vscode from 'vscode';
import { ThemeManager } from './themeManager';
import { PaletteLoader } from './paletteLoader';
import { ConfigWatcher } from './configWatcher';

export function activate(context: vscode.ExtensionContext) {
    console.log('DotFlux is now active!');

    const themeManager = new ThemeManager();
    const paletteLoader = new PaletteLoader(context);
    const configWatcher = new ConfigWatcher(themeManager, paletteLoader);

    // Register Commands
    let importDisposable = vscode.commands.registerCommand('dotflux.importPalette', async () => {
        const fileUris = await vscode.window.showOpenDialog({
            canSelectMany: false,
            openLabel: 'Import Palette',
            filters: {
                'JSON files': ['json']
            }
        });

        if (fileUris && fileUris[0]) {
            const path = fileUris[0].fsPath;
            // Update configuration to use Custom and set path
            const config = vscode.workspace.getConfiguration('dotflux');
            await config.update('activePalette', 'Custom', vscode.ConfigurationTarget.Global);
            await config.update('customPalettePath', path, vscode.ConfigurationTarget.Global);
            vscode.window.showInformationMessage(`Imported palette from ${path}`);
        }
    });

    let resetDisposable = vscode.commands.registerCommand('dotflux.reset', () => {
        themeManager.reset();
    });

    context.subscriptions.push(importDisposable);
    context.subscriptions.push(resetDisposable);

    // Initial update on load
    configWatcher.updateTheme();
}

export function deactivate() { }
