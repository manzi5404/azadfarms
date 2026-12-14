import fs from 'node:fs'
import path from 'node:path'
import { EMAIL, PHONE_E164 } from '../src/config.js'

const dist = path.resolve('dist')
const base = 'https://azadfarms.example'
const pages = {
  'index.html': ['Azad Farms | Chicken supplier for Kigali businesses', 'Fresh chicken, reliable supply for restaurants, hotels and shops in Rwanda.', ''],
  'catalogue.html': ['Chicken cuts catalogue | Azad Farms', 'Explore illustrative chicken cuts and pack options for restaurants, hotels and shops.', 'catalogue'],
  'order.html': ['Prepare a business chicken order | Azad Farms', 'Prepare a demo chicken order for a restaurant, hotel or shop.', 'order'],
  'availability.html': ['Weekly chicken availability | Azad Farms', 'Demo availability status for chicken cuts supplied by Azad Farms.', 'availability'],
  'our-story.html': ['Our story | Azad Farms', 'The Azad Farms story and its location in Kamonyi District, Rwanda.', 'our-story'],
  'standards.html': ['Farm standards | Azad Farms', 'Azad Farms standards information: registration, inspection, cold chain and delivery vehicles.', 'standards'],
  'delivery.html': ['Delivery areas and schedule | Azad Farms', 'Delivery area and schedule information for Azad Farms chicken supply.', 'delivery'],
  'contact.html': ['Contact Azad Farms', 'Contact details and enquiry form for Azad Farms chicken supply.', 'contact'],
  'proposal.html': ['Azad Farms website proposal', 'Website package options for the Azad Farms owner demo.', 'proposal'],
  'owner-demo.html': ['Azad Farms owner demo', 'Local-only presentation dashboard for Azad Farms.', 'owner-demo'],
}

for (const [file, [title, description, route]] of Object.entries(pages)) {
  const target = path.join(dist, file)
  if (!fs.existsSync(target)) continue
  let html = fs.readFileSync(target, 'utf8')
  const canonical = route ? `${base}/${route}` : `${base}/`
  const robots = route === 'owner-demo' ? 'noindex, nofollow' : 'index, follow'
  const organization = {
    '@context':'https://schema.org',
    '@type':'Organization',
    name:'Azad Farms',
    telephone:PHONE_E164,
    email:EMAIL,
    areaServed:'Kigali',
    address:{'@type':'PostalAddress',addressLocality:'Kamonyi District',addressCountry:'RW'}
  }
  const localBusiness = {
    '@context':'https://schema.org',
    '@type':'LocalBusiness',
    name:'Azad Farms',
    telephone:PHONE_E164,
    email:EMAIL,
    areaServed:'Kigali',
    address:{'@type':'PostalAddress',addressLocality:'Kamonyi District',addressCountry:'RW'}
  }
  const faq = route === '' ? {
    '@context':'https://schema.org',
    '@type':'FAQPage',
    mainEntity:[
      {'@type':'Question',name:'Where is Azad Farms located?',acceptedAnswer:{'@type':'Answer',text:'Azad Farms is in Kamonyi District, Rwanda, about 40 minutes from Kigali.'}},
      {'@type':'Question',name:'Can businesses request chicken orders?',acceptedAnswer:{'@type':'Answer',text:'Restaurants, hotels and shops can prepare an order through the demo order page.'}}
    ]
  } : null
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${robots}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${base}/social-preview.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Azad Farms logo on a cream background">`,
    `<meta name="twitter:image" content="${base}/social-preview.png">`,
    `<script type="application/ld+json">${JSON.stringify([organization,localBusiness,faq].filter(Boolean))}</script>`
  ].join('\n')
  html = html.replace(/<meta\s+property=["']og:image(?:[^"']*)?["'][^>]*>\s*/gi, '')
  html = html.replace('</head>', `${head}\n</head>`)
  fs.writeFileSync(target, html)
}
