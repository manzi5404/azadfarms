import Layout from '../components/Layout'
import SEO from '../components/SEO'
import PhotoPlaceholder from '../components/PhotoPlaceholder'

export default function Delivery() {
  return (
    <Layout>
      <SEO title="Delivery areas and schedule | Azad Farms" description="Delivery area and schedule information for Azad Farms chicken supply." />
      <section className="page-hero"><p className="eyebrow">Delivery · To be confirmed</p><h1>Delivery areas and schedule</h1></section>
      <section className="section split">
        <div><h2>Zones</h2><div className="placeholder-card">Delivery coverage<br /><strong>All delivery zones are to be confirmed with Azad Farms.</strong></div></div>
        <div><h2>Schedule</h2><div className="placeholder-card">Preferred days and frequency<br /><strong>Schedule: To be confirmed</strong></div></div>
      </section>
      <section className="section"><PhotoPlaceholder label="Delivery vehicle — Photo coming soon" tall /></section>
    </Layout>
  )
}
