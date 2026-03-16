import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useEffect, useCallback, useState } from 'react';
import {
  $getSelection,
  $isRangeSelection,
} from 'lexical';
import {
  $isTableCellNode,
  TableCellNode,
  $insertTableRow__EXPERIMENTAL,
  $insertTableColumn__EXPERIMENTAL,
  $deleteTableRow__EXPERIMENTAL,
  $deleteTableColumn__EXPERIMENTAL,
} from '@lexical/table';
import './TableActionMenuPlugin.css';

export default function TableActionMenuPlugin() {
  const [editor] = useLexicalComposerContext();
  const [isInTable, setIsInTable] = useState(false);
  const [tableCellNode, setTableCellNode] = useState<TableCellNode | null>(null);

  const updateTableControls = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      const anchorNode = selection.anchor.getNode();

      const cellNode = $isTableCellNode(anchorNode)
        ? anchorNode
        : anchorNode.getParents().find($isTableCellNode);

      if (cellNode && $isTableCellNode(cellNode)) {
        setIsInTable(true);
        setTableCellNode(cellNode);
      } else {
        setIsInTable(false);
        setTableCellNode(null);
      }
    }
  }, []);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        updateTableControls();
      });
    });
  }, [editor, updateTableControls]);

  const insertTableRowAtSelection = useCallback(
    (shouldInsertAfter: boolean) => {
      editor.update(() => {
        if (tableCellNode) {
          $insertTableRow__EXPERIMENTAL(shouldInsertAfter);
        }
      });
    },
    [editor, tableCellNode]
  );

  const insertTableColumnAtSelection = useCallback(
    (shouldInsertAfter: boolean) => {
      editor.update(() => {
        if (tableCellNode) {
          $insertTableColumn__EXPERIMENTAL(shouldInsertAfter);
        }
      });
    },
    [editor, tableCellNode]
  );

  const deleteTableRowAtSelection = useCallback(() => {
    editor.update(() => {
      if (tableCellNode) {
        $deleteTableRow__EXPERIMENTAL();
      }
    });
  }, [editor, tableCellNode]);

  const deleteTableColumnAtSelection = useCallback(() => {
    editor.update(() => {
      if (tableCellNode) {
        $deleteTableColumn__EXPERIMENTAL();
      }
    });
  }, [editor, tableCellNode]);

  if (!isInTable) {
    return null;
  }

  return (
    <div className="table-action-menu-container">
      <div className="table-action-menu">
        <div className="table-action-menu-section">
          <div className="table-action-menu-label">Insert</div>
          <div className="table-action-menu-buttons">
            <button
              className="table-action-button"
              onClick={() => insertTableRowAtSelection(false)}
              title="Insert row above"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              Row Above
            </button>
            <button
              className="table-action-button"
              onClick={() => insertTableRowAtSelection(true)}
              title="Insert row below"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              Row Below
            </button>
          </div>
          <div className="table-action-menu-buttons">
            <button
              className="table-action-button"
              onClick={() => insertTableColumnAtSelection(false)}
              title="Insert column left"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              Column Left
            </button>
            <button
              className="table-action-button"
              onClick={() => insertTableColumnAtSelection(true)}
              title="Insert column right"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              Column Right
            </button>
          </div>
        </div>
        <div className="table-action-menu-divider" />
        <div className="table-action-menu-section">
          <div className="table-action-menu-label">Delete</div>
          <div className="table-action-menu-buttons">
            <button
              className="table-action-button table-action-button-delete"
              onClick={deleteTableRowAtSelection}
              title="Delete row"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 6v7a1 1 0 001 1h6a1 1 0 001-1V6M2 4h12M6 4V3a1 1 0 011-1h2a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
              Delete Row
            </button>
            <button
              className="table-action-button table-action-button-delete"
              onClick={deleteTableColumnAtSelection}
              title="Delete column"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 6v7a1 1 0 001 1h6a1 1 0 001-1V6M2 4h12M6 4V3a1 1 0 011-1h2a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
              Delete Column
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
