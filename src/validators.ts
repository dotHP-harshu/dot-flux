import { Palette } from './types';

export function validatePalette(json: any): { valid: boolean; error?: string } {
    if (!json) {
        return { valid: false, error: 'JSON is empty or undefined.' };
    }
    if (typeof json.name !== 'string') {
        return { valid: false, error: 'Missing or invalid "name" field.' };
    }
    if (typeof json.author !== 'string') {
        return { valid: false, error: 'Missing or invalid "author" field.' };
    }
    if (!json.colors || typeof json.colors !== 'object') {
        return { valid: false, error: 'Missing or invalid "colors" object.' };
    }

    const requiredColors = [
        'background', 'text', 'keyword', 'function', 'string',
        'comment', 'number', 'operator', 'variable', 'attribute',
        'cursor', 'selection', 'lineNumber'
    ];

    for (const color of requiredColors) {
        if (typeof json.colors[color] !== 'string') {
            return { valid: false, error: `Missing or invalid color definition for "${color}".` };
        }
        // Basic hex check
        if (!/^#([0-9A-F]{3}){1,2}[0-9A-F]{0,2}$/i.test(json.colors[color])) {
            return { valid: false, error: `Invalid hex color for "${color}": ${json.colors[color]}` };
        }
    }

    return { valid: true };
}
