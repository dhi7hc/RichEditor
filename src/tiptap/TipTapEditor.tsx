import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Strike from '@tiptap/extension-strike';
import Link from '@tiptap/extension-link';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import TipTapToolbar from './TipTapToolbar';
import './TipTapEditor.css';

export default function TipTapEditor() {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Strike,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'tiptap-link',
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: 'tiptap-table',
        },
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: '<p>Start typing in the TipTap editor...</p>',
    editorProps: {
      attributes: {
        class: 'tiptap-editor-content',
      },
    },
  });

  return (
    <div className="tiptap-editor-container">
      <TipTapToolbar editor={editor} />
      <EditorContent editor={editor} className="tiptap-editor-wrapper" />
    </div>
  );
}
