import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useCallback, useEffect, useState } from 'react';
import {
  $getSelection,
  $isRangeSelection,
  FORMAT_TEXT_COMMAND,
  UNDO_COMMAND,
  REDO_COMMAND,
  $createParagraphNode,
} from 'lexical';
import { $setBlocksType } from '@lexical/selection';
import { $createHeadingNode, HeadingTagType } from '@lexical/rich-text';
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  REMOVE_LIST_COMMAND,
  $isListNode,
} from '@lexical/list';
import { $isLinkNode, TOGGLE_LINK_COMMAND } from '@lexical/link';
import { INSERT_TABLE_COMMAND } from '@lexical/table';
import './ToolbarPlugin.css';

export default function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [blockType, setBlockType] = useState('paragraph');
  const [isLink, setIsLink] = useState(false);

  const updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      setIsBold(selection.hasFormat('bold'));
      setIsItalic(selection.hasFormat('italic'));
      setIsUnderline(selection.hasFormat('underline'));
      setIsStrikethrough(selection.hasFormat('strikethrough'));
      
      // Check for link
      const node = selection.anchor.getNode();
      const parent = node.getParent();
      if ($isLinkNode(parent) || $isLinkNode(node)) {
        setIsLink(true);
      } else {
        setIsLink(false);
      }
      
      // Check for list type
      const anchorNode = selection.anchor.getNode();
      const element = anchorNode.getKey() === 'root'
        ? anchorNode
        : anchorNode.getTopLevelElementOrThrow();
      
      if ($isListNode(element)) {
        const listType = element.getListType();
        setBlockType(listType);
      } else {
        const type = element.getType();
        if (type === 'heading') {
          const tag = (element as any).getTag();
          setBlockType(tag);
        } else {
          setBlockType(type);
        }
      }
    }
  }, []);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        updateToolbar();
      });
    });
  }, [editor, updateToolbar]);

  const formatHeading = (headingSize: HeadingTagType) => {
    if (blockType !== headingSize) {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          $setBlocksType(selection, () => $createHeadingNode(headingSize));
        }
      });
      setBlockType(headingSize);
    }
  };

  const formatParagraph = () => {
    if (blockType !== 'paragraph') {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          $setBlocksType(selection, () => $createParagraphNode());
        }
      });
      setBlockType('paragraph');
    }
  };

  const formatBulletList = () => {
    if (blockType !== 'bullet') {
      editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
    }
  };

  const formatNumberedList = () => {
    if (blockType !== 'number') {
      editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
    }
  };

  const insertLink = () => {
    if (!isLink) {
      const url = prompt('Enter URL:');
      if (url) {
        editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
      }
    } else {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
    }
  };

  const insertTable = () => {
    editor.dispatchCommand(INSERT_TABLE_COMMAND, {
      columns: '3',
      rows: '3',
    });
  };

  return (
    <div className="toolbar">
      <button
        onClick={() => {
          editor.dispatchCommand(UNDO_COMMAND, undefined);
        }}
        className="toolbar-item"
        aria-label="Undo"
      >
        ↶ Undo
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(REDO_COMMAND, undefined);
        }}
        className="toolbar-item"
        aria-label="Redo"
      >
        ↷ Redo
      </button>
      <span className="toolbar-divider" />
      <button
        onClick={formatParagraph}
        className={`toolbar-item ${blockType === 'paragraph' ? 'active' : ''}`}
        aria-label="Paragraph"
      >
        P
      </button>
      <button
        onClick={() => formatHeading('h1')}
        className={`toolbar-item ${blockType === 'h1' ? 'active' : ''}`}
        aria-label="Heading 1"
      >
        H1
      </button>
      <button
        onClick={() => formatHeading('h2')}
        className={`toolbar-item ${blockType === 'h2' ? 'active' : ''}`}
        aria-label="Heading 2"
      >
        H2
      </button>
      <button
        onClick={() => formatHeading('h3')}
        className={`toolbar-item ${blockType === 'h3' ? 'active' : ''}`}
        aria-label="Heading 3"
      >
        H3
      </button>
      <span className="toolbar-divider" />
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
        }}
        className={`toolbar-item ${isBold ? 'active' : ''}`}
        aria-label="Format Bold"
      >
        <b>B</b>
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
        }}
        className={`toolbar-item ${isItalic ? 'active' : ''}`}
        aria-label="Format Italics"
      >
        <i>I</i>
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline');
        }}
        className={`toolbar-item ${isUnderline ? 'active' : ''}`}
        aria-label="Format Underline"
      >
        <u>U</u>
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough');
        }}
        className={`toolbar-item ${isStrikethrough ? 'active' : ''}`}
        aria-label="Format Strikethrough"
      >
        <s>S</s>
      </button>
      <span className="toolbar-divider" />
      <button
        onClick={insertLink}
        className={`toolbar-item ${isLink ? 'active' : ''}`}
        aria-label="Insert Link"
      >
        🔗 Link
      </button>
      <span className="toolbar-divider" />
      <button
        onClick={formatBulletList}
        className={`toolbar-item ${blockType === 'bullet' ? 'active' : ''}`}
        aria-label="Bullet List"
      >
        • List
      </button>
      <button
        onClick={formatNumberedList}
        className={`toolbar-item ${blockType === 'number' ? 'active' : ''}`}
        aria-label="Numbered List"
      >
        1. List
      </button>
      <span className="toolbar-divider" />
      <button
        onClick={insertTable}
        className="toolbar-item"
        aria-label="Insert Table"
      >
        ⊞ Table
      </button>
    </div>
  );
}
