import { useState } from 'react'
import './App.css'
import LexicalEditor from './components/LexicalEditor'
import TipTapEditor from './tiptap/TipTapEditor'

function App() {
  const [activeEditor, setActiveEditor] = useState<'lexical' | 'tiptap'>('lexical')

  return (
    <div className="App">
      <h1>Rich Text Editor Comparison</h1>
      <div className="editor-switcher">
        <button
          className={`editor-switch-btn ${activeEditor === 'lexical' ? 'active' : ''}`}
          onClick={() => setActiveEditor('lexical')}
        >
          Lexical Editor
        </button>
        <button
          className={`editor-switch-btn ${activeEditor === 'tiptap' ? 'active' : ''}`}
          onClick={() => setActiveEditor('tiptap')}
        >
          TipTap Editor
        </button>
      </div>
      {activeEditor === 'lexical' ? <LexicalEditor /> : <TipTapEditor />}
    </div>
  )
}

export default App
