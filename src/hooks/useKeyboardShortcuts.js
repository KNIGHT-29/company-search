import { useEffect } from 'react'

export default function useKeyboardShortcuts({
  query,
  onQueryChange,
  onFocusSearch,
}) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.repeat
      ) {
        return
      }

      if (document.querySelector('dialog[open]')) {
        return
      }

      const target = event.target

      const searchInput = document.getElementById(
        'company-search-input'
      )

      const isEditing =
        target instanceof HTMLElement &&
        (
          target.matches(
            'textarea, select, input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"])'
          ) ||
          target.isContentEditable
        )

      if (event.key === '/' && !isEditing) {
        event.preventDefault()
        onFocusSearch()
        return
      }

      if (
        event.key === 'Escape' &&
        query.length > 0 &&
        (!isEditing || target === searchInput)
      ) {
        event.preventDefault()

        onQueryChange('')
        onFocusSearch()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [query, onQueryChange, onFocusSearch])
}