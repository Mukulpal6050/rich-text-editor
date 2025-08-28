import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

function Editor({ value, onChange, modules, dark, quillRef }) {
  return (
    <div className={`editor-wrapper ${dark ? 'editor-dark' : ''}`}>
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value}
        onChange={onChange}
        placeholder="Start typing..."
        modules={modules}
      />
    </div>
  )
}

export default Editor


