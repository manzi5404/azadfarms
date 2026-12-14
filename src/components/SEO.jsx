import { useEffect } from 'react'
import { EMAIL, PHONE_E164 } from '../config'

export default function SEO({ title, description, faqs = [], noindex = false }) {
  useEffect(() => {
    document.title = title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta) }
    meta.content = description
    let robots = document.querySelector('meta[name="robots"]')
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots) }
    robots.content = noindex ? 'noindex, nofollow' : 'index, follow'

    const jsonLd = [
      { '@context': 'https://schema.org', '@type': 'Organization', name: 'Azad Farms', email: EMAIL, telephone: PHONE_E164, areaServed: 'Kigali', address: { '@type': 'PostalAddress', addressLocality: 'Kamonyi District', addressCountry: 'RW' } },
      { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Azad Farms', email: EMAIL, telephone: PHONE_E164, areaServed: 'Kigali', address: { '@type': 'PostalAddress', addressLocality: 'Kamonyi District', addressCountry: 'RW' } },
      faqs.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) } : null,
    ].filter(Boolean)
    let script = document.querySelector('#route-jsonld')
    if (!script) { script = document.createElement('script'); script.id = 'route-jsonld'; script.type = 'application/ld+json'; document.head.appendChild(script) }
    script.textContent = JSON.stringify(jsonLd)
  }, [title, description, faqs])
  return null
}
