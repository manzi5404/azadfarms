import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
import WhatsAppPreview from '../components/WhatsAppPreview'
import { EMAIL, INSTAGRAM, LOCATION, PHONE_DISPLAY, PHONE_E164, publicInfoNote } from '../config'
import SuccessView from '../components/SuccessView'
import { useLanguage } from '../hooks/useLanguage'

export default function Contact() {
  const lang = useLanguage()
  const [success, setSuccess] = useState(false)
  const [wa, setWa] = useState(false)
  const [summary, setSummary] = useState('')
  const [storageError, setStorageError] = useState('')
  const submit = e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      localStorage.setItem('azad-contact', JSON.stringify(data))
      setStorageError('')
      setSuccess(true)
    } catch {
      setStorageError(lang === 'FR'
        ? 'Impossible d’enregistrer votre demande dans le stockage local de ce navigateur. Rien n’a été enregistré ni envoyé.'
        : 'This browser could not save your enquiry locally. Nothing has been saved or sent.')
    }
  }
  const preview = () => {
    setSummary('Hello Azad Farms, I would like to make a business enquiry.')
    setWa(true)
  }
  return (
    <Layout>
      <SEO title="Contact Azad Farms" description="Contact details and enquiry form for Azad Farms chicken supply." />
      <section className="page-hero"><p className="eyebrow">{lang === 'FR' ? 'Contact · Démo' : 'Contact · Demo'}</p><h1>{lang === 'FR' ? 'Entrons en contact' : 'Start a conversation'}</h1></section>
      <section className="section contact-grid">
        <aside className="contact-details">
          <h2>{lang === 'FR' ? 'Informations publiques' : 'Public information'}</h2>
          <p><Phone /><a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a></p>
          <p><Mail /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><span>IG</span><a href={INSTAGRAM} target="_blank" rel="noreferrer">@azadfarms.rw</a></p>
          <p><MapPin /><span>{LOCATION}</span></p>
          <small>{publicInfoNote}</small>
          <button className="button outline" onClick={preview}>{lang === 'FR' ? 'Aperçu WhatsApp' : 'WhatsApp preview'}</button>
        </aside>
        {success ? <SuccessView><h2>{lang === 'FR' ? 'Demande enregistrée localement' : 'Enquiry saved locally'}</h2><p>{lang === 'FR' ? 'Aucun courriel ni message n’a été envoyé.' : 'Nothing was emailed or sent.'}</p><button className="button outline" onClick={() => setSuccess(false)}>{lang === 'FR' ? 'Envoyer une autre demande' : 'Send another enquiry'}</button></SuccessView> : (
          <div>
            {storageError && <p className="form-error" role="alert">{storageError}</p>}
            <form onSubmit={submit} className="compact-form contact-form">
              <label>{lang === 'FR' ? 'Nom' : 'Name'}<input name="name" required /></label>
              <label>{lang === 'FR' ? 'Entreprise' : 'Business'}<input name="business" /></label>
              <label>WhatsApp<input name="whatsapp" required /></label>
              <label>{lang === 'FR' ? 'Message' : 'Message'}<textarea name="message" rows="5" required /></label>
              <button className="button" type="submit">{lang === 'FR' ? 'Enregistrer la demande · Démo uniquement' : 'Save enquiry · Demo only'}</button>
            </form>
          </div>
        )}
      </section>
      <WhatsAppPreview open={wa} onClose={() => setWa(false)} summary={summary} />
    </Layout>
  )
}
