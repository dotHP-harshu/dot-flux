export interface PaletteColors {
    background: string;
    text: string;
    keyword: string;
    function: string;
    string: string;
    comment: string;
    number: string;
    operator: string;
    variable: string;
    attribute: string;
    cursor: string;
    selection: string;
    lineNumber: string;
}

export interface Palette {
    name: string;
    author: string;
    colors: PaletteColors;
}
