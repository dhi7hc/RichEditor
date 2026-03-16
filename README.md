# Vite + React + TypeScript + Lexical Editor

A modern rich text editor built with React, Vite, TypeScript, and Facebook's Lexical editor framework.

**NEW:** Now includes **TipTap Editor** for side-by-side comparison! Switch between Lexical and TipTap to see which editor fits your needs better.

📖 **[Read the detailed comparison →](COMPARISON.md)**

## Features

- ⚡️ Fast development with Vite
- ⚛️ React 18 with TypeScript
- 📝 Rich text editing powered by Lexical
- 🎨 Modern UI with formatting toolbar
- 📐 TypeScript for type safety

## Toolbar Features

The editor includes a comprehensive toolbar with the following formatting options:

### Text Formatting
- **Bold** (`B`) - Make text bold
- **Italic** (`I`) - Italicize text
- **Underline** (`U`) - Underline text
- **Strikethrough** (`S`) - Strike through text

### Block Formatting
- **Paragraph** (`P`) - Standard paragraph format
- **Headings** - H1, H2, and H3 heading styles

### Links
- **Link** (🔗) - Insert and remove hyperlinks
  - Click to add a link (prompts for URL)
  - Click again on linked text to remove link

### Lists
- **Bullet List** (•) - Create unordered lists
- **Numbered List** (1.) - Create ordered lists
- Toggle to add/remove list formatting

### Tables
- **Insert Table** (⊞) - Insert 3x3 editable tables
- **Table Actions Menu** (appears when cursor is in table):
  - Insert Row Above/Below
  - Insert Column Left/Right
  - Delete Row/Column
  - Resizable columns (drag cell borders)

### History
- **Undo** (↶) - Undo last change
- **Redo** (↷) - Redo last undone change

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at [http://localhost:5173/](http://localhost:5173/)

### Build

Build the project for production:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
demo/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── LexicalEditor.tsx          # Main editor component with plugins
│   │   ├── LexicalEditor.css          # Editor and table styles
│   │   ├── ToolbarPlugin.tsx          # Formatting toolbar with all buttons
│   │   ├── ToolbarPlugin.css          # Toolbar styles
│   │   ├── TableActionMenuPlugin.tsx  # Table row/column manipulation
│   │   ├── TableActionMenuPlugin.css  # Table menu styles
│   │   └── TableCellPlugin.tsx        # Table cell mutation listener
│   ├── App.tsx                         # Main app component
│   ├── App.css                         # App styles
│   ├── main.tsx                        # App entry point
│   ├── index.css                       # Global styles
│   └── vite-env.d.ts                  # Type declarations
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Technologies Used

- **Vite**: Next-generation frontend build tool
- **React**: UI library
- **TypeScript**: Type-safe JavaScript
- **Lexical**: Extensible text editor framework by Meta
  - `lexical`: Core editor functionality
  - `@lexical/react`: React bindings for Lexical
  - `@lexical/rich-text`: Rich text editing support
  - `@lexical/list`: List support (bullet and numbered)
  - `@lexical/link`: Link support
  - `@lexical/table`: Table support
  - `@lexical/selection`: Selection utilities

## Feature Implementation Details

| Feature | Status | Implementation |
|---------|--------|----------------|
| **Bold / Italic / Underline / Strikethrough** | ✅ Complete | Built-in via `RichTextPlugin` + `FORMAT_TEXT_COMMAND` |
| **Bullet / Numbered Lists** | ✅ Complete | `ListNode` + `INSERT_ORDERED_LIST_COMMAND` / `INSERT_UNORDERED_LIST_COMMAND` |
| **Links** | ✅ Complete | `LinkNode` + `TOGGLE_LINK_COMMAND` with URL prompt |
| **Headings / Paragraph Styles** | ✅ Complete | H1-H3 via `HeadingNode` + `$setBlocksType` |
| **Tables** | ✅ Complete | `TableNode`, `TableRowNode`, `TableCellNode` with custom plugin |
| **Resizable Table Columns** | ✅ Complete | CSS `resize: horizontal` on table cells |
| **Insert / Delete Row / Column** | ✅ Complete | Custom commands via `TableActionMenuPlugin` |
| **Undo / Redo** | ✅ Complete | `HistoryPlugin` integrated in toolbar |
| **Copy / Paste** | ✅ Complete | Rich text clipboard handled automatically |

## Customization

### Adding More Toolbar Features

To add more toolbar features, modify [src/components/ToolbarPlugin.tsx](src/components/ToolbarPlugin.tsx) and add new buttons with corresponding Lexical commands.

### Styling

- Editor styles: [src/components/LexicalEditor.css](src/components/LexicalEditor.css)
- Toolbar styles: [src/components/ToolbarPlugin.css](src/components/ToolbarPlugin.css)
- Global styles: [src/index.css](src/index.css)

## Learn More

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Lexical Documentation](https://lexical.dev/)

## License

MIT
