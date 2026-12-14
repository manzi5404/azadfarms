import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
import WhatsAppPreview from '../components/WhatsAppPreview'
import SuccessView from '../components/SuccessView'
import { useLanguage } from '../hooks/useLanguage'

export default function Order() {
  const lang = useLanguage()
  const [items, setItems] = useState([{ cut: 'Whole bird', quantity: '' }])
  const [success, setSuccess] = useState(false)
  const [preview, setPreview] = useState(false)
  const [form, setForm] = useState({})
  const [storageError, setStorageError] = useState('')
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const itemSummary = items.filter(i => i.quantity).map(i => `${i.cut}: ${i.quantity}`).join('\n')
  const summary = `Hello Azad Farms,\n\nBusiness: ${form.business || 'To be confirmed'}\nBusiness type: ${form.type || 'To be confirmed'}\nContact: ${form.contact || 'To be confirmed'}\nWhatsApp: ${form.whatsapp || 'To be confirmed'}\n\nOrder:\n${itemSummary || 'To be confirmed'}\n\nDelivery area: ${form.area || 'To be confirmed'}\nFrequency: ${form.frequency || 'To be confirmed'}\nPreferred days: ${form.days || 'To be confirmed'}\nNotes: ${form.notes || 'None'}`
  const submit = e => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) return
    try {
      localStorage.setItem('azad-last-order', JSON.stringify({ form, items }))
      setStorageError('')
      setSuccess(true)
    } catch {
      setStorageError(lang === 'FR'
        ? 'Impossible d’enregistrer cette commande dans le stockage local de ce navigateur. Aucune commande n’a été enregistrée.'
        : 'This browser could not save the order locally. No order has been saved.')
    }
  }
  const lastOrder = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('azad-last-order'))
      if (saved) {
        setForm(saved.form || {})
        setItems(saved.items || [{ cut: 'Whole bird', quantity: '' }])
        setStorageError('')
      } else {
        setStorageError(lang === 'FR' ? 'Aucune commande précédente enregistrée sur cet appareil.' : 'No previous order is saved on this device.')
      }
    } catch {
      setStorageError(lang === 'FR'
        ? 'Impossible de lire la dernière commande depuis le stockage local.'
        : 'The previous order could not be read from local storage.')
    }
  }
  return (
    <Layout>
      <SEO title="Prepare a business chicken order | Azad Farms" description="Prepare a demo chicken order for a restaurant, hotel or shop." />
      <section className="page-hero"><p className="eyebrow">{lang === 'FR' ? 'Commande professionnelle · Démo' : 'Business order · Demo'}</p><h1>{lang === 'FR' ? 'Préparez votre commande' : 'Prepare your order'}</h1><p>{lang === 'FR' ? 'Aucun prix n’est collecté. La disponibilité et la livraison restent à confirmer.' : 'No prices are collected. Availability and delivery details remain to be confirmed.'}</p></section>
      {success ? (
        <SuccessView>
          <span className="success-mark">✓</span><h2>{lang === 'FR' ? 'Commande enregistrée localement' : 'Order saved locally'}</h2><p>{lang === 'FR' ? 'Ceci est une démo. Rien n’a été envoyé ni commandé.' : 'This is a demo. Nothing was sent or placed.'}</p>
          <div className="action-row"><button className="button" onClick={() => setPreview(true)}>{lang === 'FR' ? 'Aperçu WhatsApp' : 'Preview for WhatsApp'}</button><button className="button outline" onClick={() => { setSuccess(false); setForm({}) }}>{lang === 'FR' ? 'Préparer une autre commande' : 'Prepare another order'}</button></div>
        </SuccessView>
      ) : (
        <section className="section form-section">
          <button type="button" className="text-link repeat" onClick={lastOrder}>{lang === 'FR' ? 'Reprendre la dernière commande' : 'Order same as last time'}</button>
          {storageError && <p className="form-error" role="alert">{storageError}</p>}
          <form onSubmit={submit} className="order-form">
            <div className="field-grid">
              <label>{lang === 'FR' ? 'Nom de l’entreprise' : 'Business name'}<input name="business" value={form.business || ''} onChange={update} required /></label>
              <label>{lang === 'FR' ? 'Type d’entreprise' : 'Business type'}<select name="type" value={form.type || ''} onChange={update} required><option value="">{lang === 'FR' ? 'Choisir' : 'Select type'}</option><option>Restaurant</option><option>Hotel</option><option>Shop</option><option>Other</option></select></label>
              <label>{lang === 'FR' ? 'Nom du contact' : 'Contact name'}<input name="contact" value={form.contact || ''} onChange={update} required /></label>
              <label>WhatsApp<input name="whatsapp" value={form.whatsapp || ''} onChange={update} inputMode="tel" required /></label>
            </div>
            <fieldset><legend>{lang === 'FR' ? 'Découpes et quantités' : 'Cuts and quantities'}</legend>
              {items.map((item, index) => (
                <div className="repeat-row" key={index}>
                  <label>{lang === 'FR' ? 'Découpe' : 'Cut'}<select value={item.cut} onChange={e => setItems(items.map((v,i) => i === index ? {...v, cut:e.target.value} : v))}><option>Whole bird</option><option>Portions</option><option>Breast</option><option>Thighs</option><option>Wings</option><option>Legs</option></select></label>
                  <label>{lang === 'FR' ? 'Quantité' : 'Quantity'}<input value={item.quantity} onChange={e => setItems(items.map((v,i) => i === index ? {...v, quantity:e.target.value} : v))} required placeholder={lang === 'FR' ? 'ex. 20 poulets' : 'e.g. 20 birds'} /></label>
                  <button type="button" className="icon-button" disabled={items.length === 1} onClick={() => setItems(items.filter((_,i) => i !== index))} aria-label="Remove cut"><Trash2 /></button>
                </div>
              ))}
              <button type="button" className="text-link" onClick={() => setItems([...items, { cut: 'Whole bird', quantity: '' }])}><Plus size={17} /> {lang === 'FR' ? 'Ajouter une découpe' : 'Add another cut'}</button>
            </fieldset>
            <div className="field-grid">
              <label>{lang === 'FR' ? 'Zone de livraison' : 'Delivery area'}<input name="area" value={form.area || ''} onChange={update} placeholder={lang === 'FR' ? 'À confirmer' : 'To be confirmed'} required /></label>
              <label>{lang === 'FR' ? 'Fréquence' : 'Frequency'}<select name="frequency" value={form.frequency || ''} onChange={update} required><option value="">{lang === 'FR' ? 'Choisir' : 'Select'}</option><option>One-off</option><option>Weekly</option><option>Daily</option></select></label>
              <label>{lang === 'FR' ? 'Jours souhaités' : 'Preferred days'}<input name="days" value={form.days || ''} onChange={update} placeholder={lang === 'FR' ? 'ex. lundi' : 'e.g. Monday'} /></label>
              <label>{lang === 'FR' ? 'Notes' : 'Notes'}<textarea name="notes" value={form.notes || ''} onChange={update} rows="4" /></label>
            </div>
            <button className="button" type="submit">{lang === 'FR' ? 'Enregistrer et prévisualiser' : 'Save order & preview'}</button>
          </form>
        </section>
      )}
      <WhatsAppPreview open={preview} onClose={() => setPreview(false)} summary={summary} />
    </Layout>
  )
}
