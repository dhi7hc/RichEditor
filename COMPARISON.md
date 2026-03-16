# Lexical vs TipTap Comparison

This project implements the same rich text editor features using both **Lexical** and **TipTap** libraries so you can compare them side by side.

## 🔄 Switch Between Editors

Click the editor switcher buttons at the top to toggle between:
- **Lexical Editor** - Facebook's extensible text editor framework
- **TipTap Editor** - Headless editor built on ProseMirror

## ✨ Implemented Features (Both Editors)

### Text Formatting
- ✅ Bold
- ✅ Italic
- ✅ Underline
- ✅ Strikethrough

### Block Formatting
- ✅ Paragraph
- ✅ Headings (H1, H2, H3)

### Lists
- ✅ Bullet Lists
- ✅ Numbered Lists

### Links
- ✅ Insert/Remove Links with URL prompt

### Tables
- ✅ Insert Tables (3x3)
- ✅ Add Row Above/Below
- ✅ Add Column Left/Right
- ✅ Delete Row/Column
- ✅ Resizable Columns

### History
- ✅ Undo/Redo

## 📁 Project Structure

```
src/
├── components/           # Lexical Editor
│   ├── LexicalEditor.tsx
│   ├── ToolbarPlugin.tsx
│   └── TableActionMenuPlugin.tsx
├── tiptap/              # TipTap Editor
│   ├── TipTapEditor.tsx
│   ├── TipTapToolbar.tsx
│   └── TipTapEditor.css
└── App.tsx              # Editor Switcher
```

## 📊 Key Differences

### Lexical
**Pros:**
- Built by Facebook/Meta
- Very extensible plugin architecture
- Fine-grained control over editor state
- Excellent TypeScript support
- Collaborative editing ready

**Cons:**
- More verbose API
- Requires more setup for basic features
- Steeper learning curve
- Younger ecosystem

### TipTap
**Pros:**
- Built on ProseMirror (battle-tested)
- Simpler, more intuitive API
- Rich extension ecosystem
- Great documentation
- Quick to get started

**Cons:**
- Based on ProseMirror's architecture (can be complex for deep customization)
- Less control over low-level editor state
- Slightly larger bundle size

## 🎨 UI Implementation

### Lexical
- Custom toolbar using `dispatchCommand` API
- Floating table action menu (appears when in table)
- Plugin-based architecture

### TipTap
- Toolbar uses editor chain commands
- Inline table controls in toolbar
- Extension-based architecture

## 🚀 Running the App

```bash
npm run dev
```

Visit http://localhost:5173/ and click the editor switcher buttons to compare!

## 📦 Dependencies

### Lexical
```json
{
  "lexical": "^0.13.1",
  "@lexical/react": "^0.13.1",
  "@lexical/rich-text": "^0.13.1",
  "@lexical/list": "^0.13.1",
  "@lexical/link": "^0.13.1",
  "@lexical/table": "^0.13.1",
  "@lexical/selection": "^0.13.1"
}
```

### TipTap
```json
{
  "@tiptap/react": "^2.x",
  "@tiptap/starter-kit": "^2.x",
  "@tiptap/extension-link": "^2.x",
  "@tiptap/extension-table": "^2.x",
  "@tiptap/extension-underline": "^2.x",
  "@tiptap/extension-strike": "^2.x"
}
```

## 💡 Which One to Choose?

**Choose Lexical if:**
- You need maximum flexibility and control
- You're building a complex, custom editor
- You want the latest from Meta's team
- You plan to implement collaborative editing

**Choose TipTap if:**
- You want to get up and running quickly
- You prefer a simpler, more intuitive API
- You value extensive documentation and examples
- You're building a standard content editor

Both are excellent choices - test them both in this app to see which fits your needs!
