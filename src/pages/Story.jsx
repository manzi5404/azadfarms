import Layout from '../components/Layout'
import SEO from '../components/SEO'
import PhotoPlaceholder from '../components/PhotoPlaceholder'
import { MapPin } from 'lucide-react'

export default function Story() {
  return (
    <Layout>
      <SEO title="Our story | Azad Farms" description="The Azad Farms story and its location in Kamonyi District, Rwanda." />
      <section className="story-hero">
        <div><p className="eyebrow">Our story · Confirm with Azad</p><h1>Building systems that matter</h1></div>
        <PhotoPlaceholder label="Actual Azad/farm photo — Photo coming soon" tall />
      </section>
      <section className="section story-text">
        <p className="dropcap">Azad had a stable job in Switzerland but wasn't happy, so travelled to find what made him happy.</p>
        <p>He ended up in Ethiopia, working as a consultant for an NGO helping improve production lines.</p>
        <p>There he realised he enjoys building systems that have a good impact on people, and food is one of those systems. That is how Azad Farms started.</p>
        <aside><MapPin /><span><strong>Location</strong><br />Kamonyi District, about 40 minutes from Kigali.</span></aside>
      </section>
    </Layout>
  )
}
