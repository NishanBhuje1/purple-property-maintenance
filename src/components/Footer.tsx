import { NavLink } from 'react-router-dom'
import { Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="text-white pb-20 md:pb-0" style={{ background: '#0D0D0D' }} role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="mb-5 leading-none">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--purple)', letterSpacing: '0.02em' }}>
              PURPLE
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: '#fff', letterSpacing: '0.02em' }}>
              PROPERTY MAINTENANCE
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.6 }}>
            Professional · Reliable · Affordable · Hard Working
          </p>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 8, lineHeight: 1.6 }}>
            Hamish works hard to keep your property in perfect shape.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3
            className="mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em' }}
          >
            PAGES
          </h3>
          <ul className="space-y-3">
            <li>
              <NavLink
                to="/"
                end
                className="transition-colors hover:text-white focus-visible:outline-1 focus-visible:outline-white rounded"
                style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.5)', fontSize: 14 }}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services"
                className="transition-colors hover:text-white focus-visible:outline-1 focus-visible:outline-white rounded"
                style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.5)', fontSize: 14 }}
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className="transition-colors hover:text-white focus-visible:outline-1 focus-visible:outline-white rounded"
                style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.5)', fontSize: 14 }}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3
            className="mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em' }}
          >
            GET IN TOUCH
          </h3>
          <a
            href="tel:+61484345699"
            className="flex items-center gap-2 hover:text-[var(--purple-light)] transition-colors mb-4 focus-visible:outline-1 focus-visible:outline-[var(--purple-light)] rounded"
            style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: '#fff', letterSpacing: '0.02em', textDecoration: 'none' }}
            aria-label="Call Hamish on 0484 345 699"
          >
            <Phone size={22} aria-hidden="true" />
            0484 345 699
          </a>
          <div className="flex items-start gap-2" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
            <MapPin size={14} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span style={{ fontFamily: 'var(--font-body)' }}>Central Coast &amp; Tuggerah Lakes, NSW Australia</span>
          </div>
        </div>
      </div>

      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2"
        style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
      >
        <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>
          © {new Date().getFullYear()} Purple Property Maintenance. All rights reserved.
        </p>
        <a
          href="https://softservelab.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.25)', fontSize: 11 }}
          className="hover:text-white/50 transition-colors"
        >
          Website by Soft Serve Lab
        </a>
      </div>
    </footer>
  )
}
