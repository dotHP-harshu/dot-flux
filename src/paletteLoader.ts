import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { Palette } from './types';
import { validatePalette } from './validators';

export class PaletteLoader {
    private extensionPath: string;

    constructor(context: vscode.ExtensionContext) {
        this.extensionPath = context.extensionPath;
    }

    public loadBuiltinPalette(name: string): Palette | null {
        // Convert display name to filename format (e.g. "Rustic Beige" -> "rustic-beige.json")
        const filename = name.toLowerCase().replace(/\s+/g, '-') + '.json';
        const palettePath = path.join(this.extensionPath, 'palettes', filename);

        return this.loadPaletteFromFile(palettePath);
    }

    public loadCustomPalette(customPath: string): Palette | null {
        if (!fs.existsSync(customPath)) {
            vscode.window.showErrorMessage(`Custom palette file not found: ${customPath}`);
            return null;
        }
        return this.loadPaletteFromFile(customPath);
    }

    private loadPaletteFromFile(filePath: string): Palette | null {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const json = JSON.parse(content);
            const validation = validatePalette(json);

            if (!validation.valid) {
                vscode.window.showErrorMessage(`Invalid palette file (${path.basename(filePath)}): ${validation.error}`);
                return null;
            }
            return json as Palette;
        } catch (error) {
            vscode.window.showErrorMessage(`Error loading palette ${filePath}: ${error}`);
            return null;
        }
    }
}
