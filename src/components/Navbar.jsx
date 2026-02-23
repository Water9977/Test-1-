import { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_LINKS = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Our Doctor', href: '#doctor' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar({ scrolled }) {
    const [menuOpen, setMenuOpen] = useState(false)
    const [active, setActive] = useState('home')

    useEffect(() => {
        if (menuOpen) document.body.style.overflow = 'hidden'
        else document.body.style.overflow = ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    const handleNav = (href) => {
        setMenuOpen(false)
        setActive(href.replace('#', ''))
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
            <div className="container navbar__inner">
                {/* Logo */}
                <a className="navbar__logo" href="#home" onClick={() => handleNav('#home')} aria-label="Bliss Dental Care Home">
                    <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20" cy="20" r="20" fill="url(#lg-nav)" />
                        <path d="M20 8C16.5 8 14 10 12.5 12.2C11 10 8.5 8 5 8v2.5c2.5 0 4.5 1.5 5.5 3.8C8.8 16.5 8 18.8 8 21c0 5.8 3.5 13 12 13s12-7.2 12-13c0-2.2-.8-4.5-2.5-6.7C30.5 11.5 32.5 10 35 10V7.5c-3.5 0-6 2-7.5 4.2C26 9.8 23.5 8 20 8z" fill="white" />
                        <defs>
                            <linearGradient id="lg-nav" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#1A6FA8" />
                                <stop offset="1" stopColor="#0E4B75" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="logo-text">
                        <span className="logo-text__main">Bliss Dental</span>
                        <span className="logo-text__sub">Care</span>
                    </div>
                </a>

                {/* Desktop Nav */}
                <nav className="navbar__links" aria-label="Primary navigation">
                    {NAV_LINKS.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`navbar__link ${active === link.href.replace('#', '') ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <a
                    href="tel:+919311289955"
                    className="btn btn-primary navbar__cta"
                    aria-label="Call Bliss Dental Care now"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    Call Now
                </a>

                {/* Hamburger */}
                <button
                    className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                >
                    <span /><span /><span />
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile navigation">
                <div className="mobile-menu__overlay" onClick={() => setMenuOpen(false)} />
                <nav className="mobile-menu__panel">
                    <div className="mobile-menu__header">
                        <span className="mobile-menu__brand">Menu</span>
                        <button className="mobile-menu__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                    {NAV_LINKS.map((link, i) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="mobile-menu__link"
                            style={{ animationDelay: `${i * 0.06}s` }}
                            onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="tel:+919311289955" className="btn btn-primary mobile-menu__cta">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                        </svg>
                        +91 93112 89955
                    </a>
                </nav>
            </div>
        </header>
    )
}
