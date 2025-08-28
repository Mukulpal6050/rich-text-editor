const FALLBACK_QUOTES = [
  { content: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { content: 'Whether you think you can or you think you can’t, you’re right.', author: 'Henry Ford' },
  { content: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill' },
  { content: 'It always seems impossible until it’s done.', author: 'Nelson Mandela' },
]

async function fetchQuoteWithTimeout(ms = 6000) {
  const controller = new AbortController()
  const t = setTimeout(() => controller.abort(), ms)
  try {
    const res = await fetch('https://api.quotable.io/random', { signal: controller.signal, mode: 'cors' })
    if (!res.ok) throw new Error('Bad response')
    return await res.json()
  } finally {
    clearTimeout(t)
  }
}

import Button from './ui/Button'

function QuoteButton({ quillRef }) {
  const insertQuote = async () => {
    let data
    try {
      data = await fetchQuoteWithTimeout()
    } catch (e) {
      console.warn('Quote API failed, using local fallback.', e)
      data = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)]
    }

    const quote = data?.content || 'Stay positive, work hard, make it happen.'
    const author = data?.author || 'Unknown'

    const instance = quillRef?.current
    if (!instance) return

    const quill = instance.getEditor ? instance.getEditor() : instance
    quill.focus()
    const range = quill.getSelection(true)
    const insertAt = range && typeof range.index === 'number' ? range.index : quill.getLength()
    const html = `<blockquote>${quote} — ${author}</blockquote><p><br/></p>`
    quill.clipboard.dangerouslyPasteHTML(insertAt, html, 'user')
  }

  return (
    <Button onClick={insertQuote}>Insert Quote</Button>
  )
}

export default QuoteButton


