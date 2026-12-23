'use client'
import { useState } from 'react'
import { PROFILE } from '../data/content'

export default function CopyEmail({ className }) {
  const [state, setState] = useState('Copy email')
  const copy = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setState('Copied') } catch { setState(PROFILE.email) }
    setTimeout(() => setState('Copy email'), 2400)
  }
  return <button type="button" onClick={copy} className={className}><span aria-live="polite">{state}</span></button>
}
