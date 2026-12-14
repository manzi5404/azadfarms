import { X } from 'lucide-react'
import { DEMO_MODE, WHATSAPP_NUMBER } from '../config'

export default function WhatsAppPreview({ open, onClose, summary, title = 'WhatsApp preview' }) {
  if (!open) return null
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`
  const action = () => {
    if (!DEMO_MODE) window.open(url, '_blank', 'noopener,noreferrer')
  }
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="wa-title">
        <button className="modal-close" onClick={onClose} aria-label="Close preview"><X /></button>
        <p className="eyebrow">Demo preview</p>
        <h2 id="wa-title">{title}</h2>
        <pre className="message-preview">{summary}</pre>
        {DEMO_MODE ? (
          <button className="button" onClick={action} disabled>Send on WhatsApp · Demo only</button>
        ) : (
          <button className="button" onClick={action}>Send on WhatsApp</button>
        )}
        <p className="small-note">No real message is sent in demo mode.</p>
      </section>
    </div>
  )
}
