/**
 * Smooth-scrolls to an element by id without changing the URL hash.
 */
export function scrollTo(id) {
  if (!id || id === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/**
 * Returns an onClick handler that smooth-scrolls to `id` without hash in URL.
 */
export function useSmoothLink(id) {
  return (e) => {
    e.preventDefault()
    scrollTo(id)
  }
}
