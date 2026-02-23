import './Footer.css'

const MAPS_URL = 'https://maps.app.goo.gl/KinTmZdnnCN6Lmv79'

const NAV_LINKS = [
    { href: '#home', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#doctor', label: 'Our Doctor' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#contact', label: 'Contact' },
]

const SERVICES_LINKS = [
    'Dental Implants', 'Laser Dentistry', 'Root Canal (RCT)',
    'Braces & Orthodontics', 'Smile Makeover', 'Crown & Bridge',
    'Gum Treatment', 'Paediatric Care',
]

export default function Footer() {
    return (
        <footer className="footer" role="contentinfo">
            <div className="footer__main">
                <div className="container">
                    <div className="footer__grid">
                        {/* Brand */}
                        <div className="footer__brand">
                            <div className="footer__logo">
                                <div className="footer__logo-icon" aria-hidden="true">
                                    <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
                                        <path d="M20 4C13 4 8 9 8 16c0 4 2 7.5 5 9.5L15 36h10l2-10.5c3-2 5-5.5 5-9.5 0-7-5-12-12-12z" fill="url(#f-grad)" />
                                        <circle cx="17" cy="16" r="2.5" fill="rgba(255,255,255,0.6)" />
                                        <circle cx="23" cy="16" r="2.5" fill="rgba(255,255,255,0.6)" />
                                        <defs>
                                            <linearGradient id="f-grad" x1="8" y1="4" x2="32" y2="36" gradientUnits="userSpaceOnUse">
                                                <stop stopColor="#2E8BC0" /><stop offset="1" stopColor="#1A6FA8" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                <div>
                                    <div className="footer__logo-name">Bliss Dental Care</div>
                                    <div className="footer__logo-tagline">Your Smile, Our Passion</div>
                                </div>
                            </div>
                            <p className="footer__desc">
                                Premium dental care for the whole family in Sector 61, Noida.
                                15+ years of expertise, 10,000+ happy smiles, and a 4.9★ rating that speaks for itself.
                            </p>
                            <div className="footer__rating">
                                <span className="footer__stars">★★★★★</span>
                                <span className="footer__rating-text">4.9 / 5 — 958+ Reviews</span>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer__col">
                            <div className="footer__col-title">Quick Links</div>
                            <ul className="footer__list">
                                {NAV_LINKS.map((l) => (
                                    <li key={l.href}>
                                        <a href={l.href} className="footer__link">{l.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div className="footer__col">
                            <div className="footer__col-title">Our Services</div>
                            <ul className="footer__list">
                                {SERVICES_LINKS.map((s) => (
                                    <li key={s}>
                                        <a href="#services" className="footer__link">{s}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="footer__col">
                            <div className="footer__col-title">Get in Touch</div>
                            <div className="footer__contact-list">
                                <a href="tel:+919311289955" className="footer__contact-item" id="footer-call-btn">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                                    </svg>
                                    +91 93112 89955
                                </a>
                                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="footer__contact-item" id="footer-directions-btn">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                                    </svg>
                                    C-101, Sector 61, Noida
                                </a>
                                <div className="footer__contact-item no-link">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    Mon–Fri: 10am–8pm
                                </div>
                            </div>

                            <a href="tel:+919311289955" className="btn btn-primary footer__cta" id="footer-book-btn">
                                Book Appointment
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="container footer__bottom-inner">
                    <p>© {new Date().getFullYear()} Bliss Dental Care. All rights reserved.</p>
                    <p className="footer__bottom-right">
                        Serving Sector 61, Sector 62, Sector 63 & all of Noida
                    </p>
                </div>
            </div>
        </footer>
    )
}
