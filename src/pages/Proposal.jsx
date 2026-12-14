import Layout from '../components/Layout'
import SEO from '../components/SEO'

export default function Proposal() {
  return (
    <Layout>
      <SEO title="Azad Farms website proposal" description="Website package options for the Azad Farms owner demo." />
      <section className="page-hero proposal-hero"><p className="eyebrow">Owner proposal · Demo</p><h1>Three ways to grow</h1></section>
      <section className="section package-grid">
        {[['1','Visible and professional','A clear public website that presents the farm, catalogue and ways to get in touch.'],['2','Take orders','A structured order page with repeatable items and WhatsApp preview.'],['3','Track and sell','A working owner area for batches, stock, orders and customers.']].map(([n,title,copy]) => <article key={n}><span>{n}</span><h2>{title}</h2><p>{copy}</p></article>)}
      </section>
      <section className="section next-steps"><p className="eyebrow">Next steps</p><h2>Confirm the story, add approved photos, and review the offer.</h2><p><strong>Package 3 needs a backend and is built only after discussion.</strong></p></section>
    </Layout>
  )
}
