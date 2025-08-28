function stripHtml(html) {
  const tmp = document.createElement('div')
  tmp.innerHTML = html || ''
  const text = tmp.textContent || tmp.innerText || ''
  return text
}

function computeStats(html) {
  const text = stripHtml(html).trim()
  const words = text ? text.split(/\s+/).length : 0
  const chars = text.length
  return { words, chars }
}

function Counter({ html }) {
  const { words, chars } = computeStats(html)
  return (
    <div className="counter">
      <span>{words} words</span>
      <span>·</span>
      <span>{chars} characters</span>
    </div>
  )
}

export default Counter


