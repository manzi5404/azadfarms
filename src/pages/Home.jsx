import { Link } from 'react-router-dom'
import { ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
import PhotoPlaceholder from '../components/PhotoPlaceholder'
import WhatsAppPreview from '../components/WhatsAppPreview'
import { availability } from '../data/availability'
import { WHATSAPP_NUMBER } from '../config'
import { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { DEMO_UPDATED_ON, DEMO_UPDATED_ON_FR } from '../data/availability'

export default function Home() {
  const [wa, setWa] = useState(false)
  const lang = useLanguage()
  const summary = 'Hello Azad Farms, I am interested in making a business chicken order.'
  return (
    <Layout>
      <SEO title="Azad Farms | Chicken supplier for Kigali businesses" description="Azad Farms supplies chicken to restaurants, hotels and shops in Rwanda. Fresh chicken, reliable supply, delivered to your door." faqs={[
        { q: 'Where is Azad Farms located?', a: 'Azad Farms is in Kamonyi District, Rwanda, about 40 minutes from Kigali.' },
        { q: 'Can businesses request chicken orders?', a: 'Yes. Restaurants, hotels and shops can prepare an order through the demo order page.' }
      ]} />
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Kamonyi District · Rwanda</p>
          <h1>{lang === 'FR' ? 'Poulet frais, approvisionnement fiable, livré à votre porte !' : 'Fresh chicken, Reliable Supply, Delivered to your Door!'}</h1>
          <p>{lang === 'FR' ? 'Approvisionnement en poulet pour les restaurants, hôtels et commerces. Zones de livraison à confirmer.' : 'Chicken supply for restaurants, hotels and shops. Delivery coverage to be confirmed.'}</p>
          <div className="action-row">
            <Link className="button" to="/order">{lang === 'FR' ? 'Commander pour votre entreprise' : 'Order for your business'} <ArrowRight size={18} /></Link>
            <button className="button outline" onClick={() => setWa(true)}><MessageCircle size={18} /> {lang === 'FR' ? 'Aperçu WhatsApp' : 'WhatsApp preview'}</button>
          </div>
          <p className="demo-label">{lang === 'FR' ? 'Concept de démonstration indépendant' : 'Independent demo concept'}</p>
        </div>
        <PhotoPlaceholder label="Photo coming soon" tall />
      </section>
      <section className="section cream">
        <div className="section-heading"><p className="eyebrow">{lang === 'FR' ? 'Comment commander' : 'How ordering works'}</p><h2>{lang === 'FR' ? 'Du choix à la livraison' : 'From selection to supply'}</h2></div>
        <ol className="steps">
          <li><span>01</span><h3>Choose cuts</h3><p>Select the cuts and quantities your business needs.</p></li>
          <li><span>02</span><h3>Send your order</h3><p>Prepare the order and preview it before WhatsApp.</p></li>
          <li><span>03</span><h3>We deliver</h3><p>Delivery areas and timing are to be confirmed.</p></li>
        </ol>
      </section>
      <section className="section">
        <div className="split">
          <div>
            <p className="eyebrow">Why Azad Farms</p>
            <h2>Built around dependable supply</h2>
          </div>
          <ul className="check-list">
            <li><Check /> Fresh chicken</li>
            <li><Check /> Reliable supply</li>
            <li><Check /> Delivered to your door</li>
          </ul>
        </div>
      </section>
      <section className="section story-band">
        <PhotoPlaceholder label="Actual Azad/farm photo — Photo coming soon" />
        <div>
          <p className="eyebrow">Our story · Confirm with Azad</p>
          <h2>Building a food system with impact</h2>
          <p>Azad left a stable job in Switzerland to find work that made him happy. His journey led to Ethiopia and a clearer idea: food systems can build meaningful impact.</p>
          <Link className="text-link" to="/our-story">Read the story <ArrowRight size={17} /></Link>
        </div>
      </section>
      <section className="section cream">
        <div className="section-heading"><p className="eyebrow">Catalogue preview</p><h2>Popular cuts</h2></div>
        <div className="cut-grid home-cut-grid">
          {['Whole bird', 'Portions', 'Breast', 'Thighs'].map(cut => <article key={cut}><span>To be confirmed</span><h3>{cut}</h3><p>Pack size to be confirmed</p></article>)}
        </div>
        <Link className="text-link" to="/catalogue">View catalogue <ArrowRight size={17} /></Link>
      </section>
      <section className="section">
        <div className="availability-head"><div><p className="eyebrow">{lang === 'FR' ? 'Disponibilité illustrative' : 'Illustrative demo availability'}</p><h2>{lang === 'FR' ? 'État indicatif des découpes' : 'Illustrative cut status'}</h2><p className="small-note">{lang === 'FR' ? `Données de démonstration, pas un stock en temps réel · Mis à jour le ${DEMO_UPDATED_ON_FR}` : `Illustrative demo data, not live inventory · Updated on ${DEMO_UPDATED_ON}`}</p></div><Link className="text-link" to="/availability">{lang === 'FR' ? 'Toute la disponibilité' : 'Full availability'} <ArrowRight size={17} /></Link></div>
        <div className="availability-list">
          {availability.map(item => <div key={item.cut}><strong>{item.cut}</strong><span className={`status ${item.status.toLowerCase().replaceAll(' ', '-')}`}>{item.status}</span><small>{item.detail}</small></div>)}
        </div>
      </section>
      <section className="closing">
        <div><p className="eyebrow">Ready to order?</p><h2>Fresh chicken, Reliable Supply, Delivered to your Door!</h2></div>
        <div className="action-row"><Link className="button" to="/order">{lang === 'FR' ? 'Préparer une commande' : 'Prepare an order'}</Link><Link className="button outline light" to="/standards#visit-form">{lang === 'FR' ? 'Demander une visite de la ferme' : 'Request a farm visit'}</Link></div>
      </section>
      <WhatsAppPreview open={wa} onClose={() => setWa(false)} summary={summary} />
    </Layout>
  )
}
