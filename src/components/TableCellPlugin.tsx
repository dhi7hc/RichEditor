import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useEffect } from 'react';
import { TableNode } from '@lexical/table';

export default function TableCellPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerMutationListener(TableNode, () => {
      // Tables are now editable
    });
  }, [editor]);

  return null;
}
