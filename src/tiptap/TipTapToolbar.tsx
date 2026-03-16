import { Editor } from '@tiptap/react';
import { useCallback } from 'react';
import './TipTapToolbar.css';

interface TipTapToolbarProps {
  editor: Editor | null;
}

export default function TipTapToolbar({ editor }: TipTapToolbarProps) {
  if (!editor) {
    return null;
  }

  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL:', previousUrl);

    if (url === null) {
      return;
    }

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const addTable = useCallback(() => {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }, [editor]);

  return (
    <div className="tiptap-toolbar">
      <button
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className="tiptap-toolbar-item"
        aria-label="Undo"
      >
        ↶ Undo
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className="tiptap-toolbar-item"
        aria-label="Redo"
      >
        ↷ Redo
      </button>
      <span className="tiptap-toolbar-divider" />
      <button
        onClick={() => editor.chain().focus().setParagraph().run()}
        className={`tiptap-toolbar-item ${editor.isActive('paragraph') ? 'active' : ''}`}
        aria-label="Paragraph"
      >
        P
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={`tiptap-toolbar-item ${editor.isActive('heading', { level: 1 }) ? 'active' : ''}`}
        aria-label="Heading 1"
      >
        H1
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`tiptap-toolbar-item ${editor.isActive('heading', { level: 2 }) ? 'active' : ''}`}
        aria-label="Heading 2"
      >
        H2
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={`tiptap-toolbar-item ${editor.isActive('heading', { level: 3 }) ? 'active' : ''}`}
        aria-label="Heading 3"
      >
        H3
      </button>
      <span className="tiptap-toolbar-divider" />
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`tiptap-toolbar-item ${editor.isActive('bold') ? 'active' : ''}`}
        aria-label="Bold"
      >
        <b>B</b>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`tiptap-toolbar-item ${editor.isActive('italic') ? 'active' : ''}`}
        aria-label="Italic"
      >
        <i>I</i>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={`tiptap-toolbar-item ${editor.isActive('underline') ? 'active' : ''}`}
        aria-label="Underline"
      >
        <u>U</u>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={`tiptap-toolbar-item ${editor.isActive('strike') ? 'active' : ''}`}
        aria-label="Strikethrough"
      >
        <s>S</s>
      </button>
      <span className="tiptap-toolbar-divider" />
      <button
        onClick={setLink}
        className={`tiptap-toolbar-item ${editor.isActive('link') ? 'active' : ''}`}
        aria-label="Insert Link"
      >
        🔗 Link
      </button>
      <span className="tiptap-toolbar-divider" />
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`tiptap-toolbar-item ${editor.isActive('bulletList') ? 'active' : ''}`}
        aria-label="Bullet List"
      >
        • List
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={`tiptap-toolbar-item ${editor.isActive('orderedList') ? 'active' : ''}`}
        aria-label="Numbered List"
      >
        1. List
      </button>
      <span className="tiptap-toolbar-divider" />
      <button
        onClick={addTable}
        className="tiptap-toolbar-item"
        aria-label="Insert Table"
      >
        ⊞ Table
      </button>
      {editor.isActive('table') && (
        <>
          <span className="tiptap-toolbar-divider" />
          <button
            onClick={() => editor.chain().focus().addRowBefore().run()}
            className="tiptap-toolbar-item tiptap-toolbar-item-small"
          >
            ↑ Row
          </button>
          <button
            onClick={() => editor.chain().focus().addRowAfter().run()}
            className="tiptap-toolbar-item tiptap-toolbar-item-small"
          >
            ↓ Row
          </button>
          <button
            onClick={() => editor.chain().focus().addColumnBefore().run()}
            className="tiptap-toolbar-item tiptap-toolbar-item-small"
          >
            ← Col
          </button>
          <button
            onClick={() => editor.chain().focus().addColumnAfter().run()}
            className="tiptap-toolbar-item tiptap-toolbar-item-small"
          >
            → Col
          </button>
          <button
            onClick={() => editor.chain().focus().deleteRow().run()}
            className="tiptap-toolbar-item tiptap-toolbar-item-small tiptap-toolbar-item-danger"
          >
            🗑 Row
          </button>
          <button
            onClick={() => editor.chain().focus().deleteColumn().run()}
            className="tiptap-toolbar-item tiptap-toolbar-item-small tiptap-toolbar-item-danger"
          >
            🗑 Col
          </button>
        </>
      )}
    </div>
  );
}
