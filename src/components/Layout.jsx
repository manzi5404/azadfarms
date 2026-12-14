import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { EMAIL, INSTAGRAM, PHONE_DISPLAY, PHONE_E164, publicInfoNote } from '../config'
import { updateLanguage, useLanguage } from '../hooks/useLanguage'

export function Header() {
  const [open, setOpen] = useState(false)
  const lang = useLanguage()
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  const chooseLang = value => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = value === 'FR' ? 'fr' : 'en'
      updateLanguage(value)
    }
  }
  const links = lang === 'FR'
    ? [['/', 'Accueil'], ['/catalogue', 'Catalogue'], ['/order', 'Commander'], ['/availability', 'Disponibilité'], ['/our-story', 'Notre histoire']]
    : [['/', 'Home'], ['/catalogue', 'Catalogue'], ['/order', 'Order'], ['/availability', 'Availability'], ['/our-story', 'Our story']]
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Azad Farms home">
          <img src="/logo.png" alt="Azad Farms" />
        </Link>
        <span className="demo-chip">Demo concept</span>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          <NavLink to="/contact">{lang === 'FR' ? 'Contact' : 'Contact'}</NavLink>
          <a className="header-call" href={`tel:${PHONE_E164}`}><Phone size={17} /> {lang === 'FR' ? 'Appeler' : 'Call'}</a>
        </nav>
        <div className="language" aria-label={lang === 'FR' ? 'Sélecteur de langue' : 'Language selector'}>
          <button className={lang === 'EN' ? 'active' : ''} onClick={() => chooseLang('EN')}>EN</button>
          <button className={lang === 'FR' ? 'active' : ''} onClick={() => chooseLang('FR')}>FR</button>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <img className="footer-logo" src="/logo.png" alt="Azad Farms" />
          <p>{publicInfoNote}</p>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">@azadfarms.rw</a>
        </div>
        <div>
          <h2>Explore</h2>
          <Link to="/standards">Standards</Link>
          <Link to="/delivery">Delivery</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <p className="brand-line">Concept by Manzi Lucky, not official. Not yet approved by Azad Farms.</p>
    </footer>
  )
}

export default function Layout({ children }) {
  return <><Header /><main>{children}</main><Footer /></>
}
