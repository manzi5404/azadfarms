import Layout from '../components/Layout'
import SEO from '../components/SEO'
import { availability } from '../data/availability'
import { DEMO_UPDATED_ON, DEMO_UPDATED_ON_FR } from '../data/availability'
import { useLanguage } from '../hooks/useLanguage'

export default function Availability() {
  const lang = useLanguage()
  return (
    <Layout>
      <SEO title="Weekly chicken availability | Azad Farms" description="Demo availability status for chicken cuts supplied by Azad Farms." />
      <section className="page-hero"><p className="eyebrow">{lang === 'FR' ? 'Disponibilité · Données illustratives' : 'Availability · Illustrative demo data'}</p><h1>{lang === 'FR' ? 'Disponibilité indicative' : 'Illustrative availability'}</h1><p>{lang === 'FR' ? `Données de démonstration, pas un stock en temps réel. Mise à jour le ${DEMO_UPDATED_ON_FR}.` : `Illustrative demo data, not live inventory. Updated on ${DEMO_UPDATED_ON}.`}</p></section>
      <section className="section">
        <div className="availability-table" role="table" aria-label="Chicken availability">
          {availability.map(item => (
            <div className="availability-row" role="row" key={item.cut}>
              <strong role="cell">{item.cut}</strong>
              <span role="cell" className={`status ${item.status.toLowerCase().replaceAll(' ', '-')}`}>{item.status}</span>
              <span role="cell">{item.detail}</span>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  )
}
