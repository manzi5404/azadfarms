import React from 'react'
import { ViteReactSSG } from 'vite-react-ssg'
import './styles.css'
import Home from './pages/Home.jsx'
import Catalogue from './pages/Catalogue.jsx'
import Order from './pages/Order.jsx'
import Availability from './pages/Availability.jsx'
import Story from './pages/Story.jsx'
import Standards from './pages/Standards.jsx'
import Delivery from './pages/Delivery.jsx'
import Contact from './pages/Contact.jsx'
import Proposal from './pages/Proposal.jsx'
import OwnerDemo from './pages/OwnerDemo.jsx'

export const routes = [
  { path: '/', Component: Home },
  { path: '/catalogue', Component: Catalogue },
  { path: '/order', Component: Order },
  { path: '/availability', Component: Availability },
  { path: '/our-story', Component: Story },
  { path: '/standards', Component: Standards },
  { path: '/delivery', Component: Delivery },
  { path: '/contact', Component: Contact },
  { path: '/proposal', Component: Proposal },
  { path: '/owner-demo', Component: OwnerDemo },
]

export const createRoot = ViteReactSSG(
  { routes },
  ({ isClient }) => {
    if (isClient && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'))
    }
  },
)
