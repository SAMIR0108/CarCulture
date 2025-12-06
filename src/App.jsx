import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import PageFrame from './components/PageFrame'

const pages = [
  { path: '/', name: 'Home', file: 'index.html' },
  { path: '/about', name: 'About', file: 'about.html' },
  { path: '/contact', name: 'Contact', file: 'contact.html' },
  { path: '/gallery', name: 'Gallery', file: 'gallery.html' },
  { path: '/detailing', name: 'Detailing', file: 'detailing.html' },
  { path: '/ceramic', name: 'Ceramic', file: 'ceramicdetail.html' },
  { path: '/elitewash', name: 'Elite Wash', file: 'elitewash.html' },
  { path: '/ppf', name: 'PPF', file: 'ppf.html' },
  { path: '/premiumwax', name: 'Premium Wax', file: 'premiumwax.html' },
  { path: '/restoration', name: 'Restoration', file: 'restoration.html' },
  { path: '/testimonial', name: 'Testimonials', file: 'testimonial.html' },
  { path: '/appointment', name: 'Appointment', file: 'appointment.html' },
  { path: '/getquatation', name: 'Get Quotation', file: 'getquatation.html' },
  { path: '/whatsapp', name: 'WhatsApp', file: 'whatsapp.html' },
]

export default function App(){
  return (
    <div className="app-shell">
      <nav className="react-nav">
        <div className="brand"><Link to="/">Carculture</Link></div>
        <ul>
          {pages.slice(0,6).map(p => (
            <li key={p.path}><Link to={p.path}>{p.name}</Link></li>
          ))}
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <main className="content">
        <Routes>
          {pages.map(p => (
            <Route key={p.path} path={p.path} element={<PageFrame pageFile={p.file} />} />
          ))}
        </Routes>
      </main>

      <footer className="react-footer">
        <div>© {new Date().getFullYear()} Carculture - Converted to React (Option B)</div>
      </footer>
    </div>
  )
}