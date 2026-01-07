# DotFlux Theme Framework

DotFlux is a **dynamic, highly customizable theme engine** for VS Code. Unlike traditional themes, DotFlux allows you to switch color palettes on the fly, customize colors via settings, and even import external JSON palettes without writing a single line of CSS or restarting the editor.

## Features

- **Dynamic Palettes**: Switch between built-in palettes like "Ocean Breeze", "Rustic Beige", "Cotton Candy", and more.
- **UI Customization**: Tweak cursor colors, fonts, and backgrounds directly from VS Code Settings.
- **Custom Import**: Bring your own palette definition via a simple JSON file.
- **Live Updates**: Changes apply immediately.

## Installation

1. Install the extension.
2. Select **DotFlux** as your Color Theme (`Cmd+K Cmd+T` -> `DotFlux`).

## Usage

### Switching Palettes

1. Open Settings (`Cmd+,`).
2. Search for `DotFlux`.
3. Change **Active Palette**.

### Customizing Colors

You can override specific colors in your `settings.json`:

```json
"dotflux.activePalette": "Ocean Breeze",
"dotflux.cursor.color": "#ff0000",
"dotflux.ui.background": "#000000"
```

### Importing a Custom Palette

1. Create a JSON file (e.g., `my-theme.json`) with the following structure:

```json
{
    "name": "My Custom Theme",
    "author": "Me",
    "colors": {
        "background": "#1e1e1e",
        "text": "#d4d4d4",
        "keyword": "#c586c0",
        "function": "#dcdcaa",
        "string": "#ce9178",
        "comment": "#6a9955",
        "number": "#b5cea8",
        "operator": "#d4d4d4",
        "variable": "#9cdcfe",
        "attribute": "#4ec9b0",
        "cursor": "#d4d4d4",
        "selection": "#264f78",
        "lineNumber": "#858585"
    }
}
```

2. Run the command **"DotFlux: Import Custom Palette"**.
3. Select your JSON file.

## Troubleshooting

- **Colors not updating?** Ensure "DotFlux" is the active Color Theme.
- **Invalid JSON?** The extension validates your custom palette and will show an error if fields are missing.


## Development

1.  Clone the repository.
2.  Run `npm install` to install dependencies.
3.  Run `npm run compile` to build the extension.
4.  Press `F5` to open a new VS Code window with the extension loaded.

## License

MIT
