import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
import WhatsAppPreview from '../components/WhatsAppPreview'
import { useLanguage } from '../hooks/useLanguage'

export default function Catalogue() {
  const [wa, setWa] = useState(false)
  const lang = useLanguage()
  const cuts = ['Whole bird','Portions','Breast','Thighs','Wings','Legs','Drumsticks','Custom pack']
  const summary = "Hello Azad Farms, please share today's available chicken cuts and prices."
  return (
    <Layout>
      <SEO title="Chicken cuts catalogue | Azad Farms" description="Explore illustrative chicken cuts and pack options for restaurants, hotels and shops." />
      <section className="page-hero"><p className="eyebrow">{lang === 'FR' ? 'Catalogue · Démo' : 'Catalogue · Demo'}</p><h1>{lang === 'FR' ? 'Découpes de poulet pour les professionnels' : 'Chicken cuts for business needs'}</h1><p>{lang === 'FR' ? 'Options illustratives uniquement. Découpes, formats et disponibilité à confirmer.' : 'Illustrative options only. Cuts, pack sizes and availability are to be confirmed.'}</p></section>
      <section className="section">
        <div className="cut-grid catalogue-grid">
          {cuts.map(cut => <article key={cut}><span>{lang === 'FR' ? 'À confirmer' : 'To be confirmed'}</span><h2>{cut}</h2><p>{lang === 'FR' ? 'Format : à confirmer' : 'Pack size: To be confirmed'}</p><button className="text-link" onClick={() => setWa(true)}>{lang === 'FR' ? 'Demander le prix du jour' : "Request today's price"} <ArrowRight size={17} /></button></article>)}
        </div>
        <p className="disclaimer">{lang === 'FR' ? 'Aucun prix n’est publié dans cette démo.' : 'No prices are published in this demo.'}</p>
      </section>
      <WhatsAppPreview open={wa} onClose={() => setWa(false)} summary={summary} title="Request today's price" />
    </Layout>
  )
}
