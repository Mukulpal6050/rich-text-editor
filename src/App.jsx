import { useEffect, useMemo, useRef, useState } from 'react'
import './styles/globals.css'
import './styles/theme.css'
import Editor from './components/Editor'
import Preview from './components/Preview'
import QuoteButton from './components/QuoteButton'
import Section from './components/ui/Section'
import Counter from './components/Counter'
import DarkModeToggle from './components/DarkModeToggle'
import { loadDraft, saveDraft } from './utils/storage'

function App() {
  const [html, setHtml] = useState(loadDraft())
  const [dark, setDark] = useState(false)
  const quillRef = useRef(null)

  useEffect(() => {
    saveDraft(html)
  }, [html])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const editorModules = useMemo(() => ({
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['blockquote', 'code-block'],
      ['link'],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
      ['clean'],
    ],
  }), [])

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Rich Text Viewer</h1>
        <DarkModeToggle dark={dark} setDark={setDark} />
      </header>

      <Section className="editor-section">
        <div className="editor-toolbar-row">
          <QuoteButton quillRef={quillRef} />
        </div>
        <Editor value={html} onChange={setHtml} modules={editorModules} dark={dark} quillRef={quillRef} />
        <div className="editor-meta-row">
          <Counter html={html} />
        </div>
      </Section>

      <Section className="preview-section" title="Live Preview">
        <Preview html={html} dark={dark} />
      </Section>
    </div>
  )
}

export default App
