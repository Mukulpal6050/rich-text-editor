import DOMPurify from 'dompurify'

function Preview({ html, dark }) {
  const safe = DOMPurify.sanitize(html || '')
  return (
    <div className={`preview-box ${dark ? 'preview-dark' : ''}`} dangerouslySetInnerHTML={{ __html: safe }} />
  )
}

export default Preview


