const DRAFT_KEY = 'rtv_draft_html'

export function loadDraft() {
  try {
    const stored = localStorage.getItem(DRAFT_KEY)
    return stored ?? ''
  } catch {
    return ''
  }
}

export function saveDraft(value) {
  try {
    localStorage.setItem(DRAFT_KEY, value || '')
  } catch {
    /* no-op */
  }
}


