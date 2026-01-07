import * as vscode from 'vscode';
import { Palette } from './types';

export class ThemeManager {
    public async applyPalette(palette: Palette) {
        const config = vscode.workspace.getConfiguration('workbench');
        const editorConfig = vscode.workspace.getConfiguration('editor');
        const themeConfig = vscode.workspace.getConfiguration('dotflux');

        const overrides = this.getUserOverrides(themeConfig);
        const fontConfig = this.getFontConfig(themeConfig);
        const colors = { ...palette.colors, ...overrides };

        // 1. Apply Workbench Colors
        const colorCustomizations: any = {
            "editor.background": colors.background,
            "editor.foreground": colors.text,
            "activityBar.background": colors.background,
            "sideBar.background": colors.background,
            "statusBar.background": colors.background,
            "titleBar.activeBackground": colors.background,
            "editorCursor.foreground": colors.cursor,
            "editor.selectionBackground": colors.selection,
            "editorLineNumber.foreground": colors.lineNumber,
            // Add more UI elements to make it "Premium"
            "activityBar.foreground": colors.text,
            "sideBar.foreground": colors.text,
            "statusBar.foreground": colors.text,
            // Override cursor specifically if set in dotflux config which might be different from palette
            ...(themeConfig.get('cursor.color') ? { "editorCursor.foreground": themeConfig.get('cursor.color') } : {}),
            ...(themeConfig.get('ui.background') ? { "editor.background": themeConfig.get('ui.background') } : {})
        };

        // 2. Apply Syntax Highlighting via Token Color Customizations
        const tokenColorCustomizations = {
            "textMateRules": [
                {
                    "scope": ["keyword", "storage", "storage.type", "keyword.control"],
                    "settings": { "foreground": colors.keyword, "fontStyle": "bold" }
                },
                {
                    "scope": ["entity.name.function", "support.function"],
                    "settings": { "foreground": colors.function }
                },
                {
                    "scope": ["string", "constant.character.escape"],
                    "settings": { "foreground": colors.string }
                },
                {
                    "scope": ["comment", "punctuation.definition.comment"],
                    "settings": { "foreground": colors.comment, "fontStyle": "italic" }
                },
                {
                    "scope": ["constant.numeric", "constant.language"],
                    "settings": { "foreground": colors.number }
                },
                {
                    "scope": ["keyword.operator", "punctuation.separator", "punctuation.terminator"],
                    "settings": { "foreground": colors.operator }
                },
                {
                    "scope": ["variable", "variable.parameter", "variable.other"],
                    "settings": { "foreground": colors.variable }
                },
                {
                    "scope": ["entity.other.attribute-name"],
                    "settings": { "foreground": colors.attribute }
                }
            ]
        };

        // Apply to global user settings (live update)
        // We use 'null' to remove existing keys first if needed, but updating overrides the keys.
        // We are writing to Global settings to persist across windows, but this might be annoying if user switches themes.
        // Ideally we should check if the current theme IS DotFlux.
        // For now, we assume user wants to apply these.

        await config.update('colorCustomizations', colorCustomizations, vscode.ConfigurationTarget.Global);
        await editorConfig.update('tokenColorCustomizations', tokenColorCustomizations, vscode.ConfigurationTarget.Global);

        // 3. Apply Fonts
        if (fontConfig.family) {
            await editorConfig.update('fontFamily', fontConfig.family, vscode.ConfigurationTarget.Global);
        }

        // Feedback
        vscode.window.setStatusBarMessage(`DotFlux: Applied palette "${palette.name}"`, 3000);
    }

    private getUserOverrides(config: vscode.WorkspaceConfiguration): any {
        // Collect specific overrides
        // In a real scenario, could iterate over config and finding keys starting with 'overrides.'
        // For now, assume a few keys or just dynamic merging if `dotflux.overrides` was an object.
        // The prompt asked for `dotflux.cursor.color` etc.
        return {};
    }

    private getFontConfig(config: vscode.WorkspaceConfiguration): { family: string } {
        return {
            family: config.get<string>('font.family') || ''
        };
    }

    public async reset() {
        const config = vscode.workspace.getConfiguration('workbench');
        const editorConfig = vscode.workspace.getConfiguration('editor');

        await config.update('colorCustomizations', undefined, vscode.ConfigurationTarget.Global);
        await editorConfig.update('tokenColorCustomizations', undefined, vscode.ConfigurationTarget.Global);
        // Maybe don't reset font as it might have been Custom before extension
        // await editorConfig.update('fontFamily', undefined, vscode.ConfigurationTarget.Global); 

        vscode.window.showInformationMessage('DotFlux settings reset.');
    }
}
