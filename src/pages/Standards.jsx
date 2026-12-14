import Layout from '../components/Layout'
import SEO from '../components/SEO'
import PhotoPlaceholder from '../components/PhotoPlaceholder'
import { useState } from 'react'
import SuccessView from '../components/SuccessView'
import { useLanguage } from '../hooks/useLanguage'

export default function Standards() {
  const lang = useLanguage()
  const [sent, setSent] = useState(false)
  const [storageError, setStorageError] = useState('')
  const submit = e => {
    e.preventDefault()
    try {
      localStorage.setItem('azad-farm-visit', JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))))
      setStorageError('')
      setSent(true)
    } catch {
      setStorageError(lang === 'FR'
        ? 'Impossible d’enregistrer cette demande dans le stockage local de ce navigateur. Aucune demande n’a été enregistrée ni envoyée.'
        : 'This browser could not save the visit request locally. Nothing has been saved or sent.')
    }
  }
  return (
    <Layout>
      <SEO title="Farm standards | Azad Farms" description="Azad Farms standards information: registration, inspection, cold chain and delivery vehicles." />
      <section className="page-hero"><p className="eyebrow">{lang === 'FR' ? 'Normes · À confirmer' : 'Standards · To be confirmed'}</p><h1>{lang === 'FR' ? 'Des informations claires, une fois confirmées' : 'Clear information, when it is confirmed'}</h1></section>
      <section className="section standards-grid">
        {[
          ['Registration','To be provided by Azad Farms'],
          ['Inspection','To be provided by Azad Farms'],
          ['Cold chain','To be provided by Azad Farms'],
          ['Delivery vehicles','To be provided by Azad Farms'],
        ].map(([title, detail]) => <article key={title}><h2>{title}</h2><PhotoPlaceholder label="Photo coming soon" /><p>{detail}</p></article>)}
      </section>
      <section className="section visit-section" id="visit-form">
        {sent ? <SuccessView><h2>{lang === 'FR' ? 'Demande de visite enregistrée localement' : 'Visit request saved locally'}</h2><p>{lang === 'FR' ? 'Ceci est une démo. Aucun message n’a été envoyé.' : 'This is a demo. No message was sent.'}</p></SuccessView> : (
          <div>
            <div><p className="eyebrow">{lang === 'FR' ? 'Visite de la ferme' : 'Farm visit'}</p><h2>{lang === 'FR' ? 'Demander une visite' : 'Request a visit'}</h2></div>
            {storageError && <p className="form-error" role="alert">{storageError}</p>}
            <form className="compact-form" onSubmit={submit}>
              <label>{lang === 'FR' ? 'Nom' : 'Name'}<input name="name" required /></label>
              <label>{lang === 'FR' ? 'Entreprise' : 'Business'}<input name="business" required /></label>
              <label>{lang === 'FR' ? 'Date souhaitée' : 'Preferred date'}<input name="date" type="date" required /></label>
              <button className="button" type="submit">{lang === 'FR' ? 'Enregistrer la demande de visite' : 'Save visit request'}</button>
            </form>
          </div>
        )}
      </section>
    </Layout>
  )
}
