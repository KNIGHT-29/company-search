import { useEffect, useRef, useState } from 'react'
import { motion as Motion } from 'motion/react'
import { Check, Copy } from 'lucide-react'

export default function CopyButton({ value }) {
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current)
    }
  }, [])

  async function handleCopy() {
    clearTimeout(timerRef.current)

    try {
      await navigator.clipboard.writeText(value)
      setStatus('copied')
    } catch {
      setStatus('error')
    }

    timerRef.current = setTimeout(() => {
      setStatus('idle')
    }, 2500)
  }

  return (
    <div className="shrink-0">
      <Motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={handleCopy}
        aria-label={
          status === 'copied'
            ? 'CIN copied'
            : 'Copy CIN'
        }
        title={
          status === 'error'
            ? 'Copy failed. Select and copy the CIN manually.'
            : status === 'copied'
              ? 'Copied!'
              : 'Copy CIN'
        }
        className={`flex size-11 items-center justify-center rounded-lg transition-colors ${
          status === 'copied'
            ? 'bg-emerald-50 text-emerald-700'
            : 'text-slate-500 hover:bg-brand-50 hover:text-brand-700'
        }`}
      >
        {status === 'copied' ? (
          <Check size={17} aria-hidden="true" />
        ) : (
          <Copy size={17} aria-hidden="true" />
        )}
      </Motion.button>

      <span role="status" className="sr-only">
        {status === 'copied' && 'CIN copied to clipboard'}
        {status === 'error' && 'Could not copy CIN'}
      </span>

      {status === 'error' && (
        <span className="block text-xs text-red-700">
          Copy failed
        </span>
      )}
    </div>
  )
}