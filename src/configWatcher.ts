import * as vscode from 'vscode';
import { ThemeManager } from './themeManager';
import { PaletteLoader } from './paletteLoader';

export class ConfigWatcher {
    private themeManager: ThemeManager;
    private paletteLoader: PaletteLoader;

    constructor(themeManager: ThemeManager, paletteLoader: PaletteLoader) {
        this.themeManager = themeManager;
        this.paletteLoader = paletteLoader;

        // Initialize listener
        vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('dotflux')) {
                this.updateTheme();
            }
        });
    }

    public updateTheme() {
        const config = vscode.workspace.getConfiguration('dotflux');
        const activePaletteName = config.get<string>('activePalette');
        const customPalettePath = config.get<string>('customPalettePath');
        const enableManualOverride = config.get<boolean>('enableManualOverride');

        let palette = null;

        if (activePaletteName === 'Custom' && customPalettePath) {
            palette = this.paletteLoader.loadCustomPalette(customPalettePath);
        } else if (activePaletteName && activePaletteName !== 'Custom') {
            palette = this.paletteLoader.loadBuiltinPalette(activePaletteName);
        }

        if (palette) {
            // Check for manual override logic if needed, but ThemeManager handles overrides.
            this.themeManager.applyPalette(palette);
        }
    }
}
