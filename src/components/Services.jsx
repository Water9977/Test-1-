import { useState } from 'react'
import './Services.css'

const SERVICES = [
    {
        id: 'laser',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s1-grad)" opacity="0.15" />
                <path d="M24 10v6M24 32v6M10 24h6M32 24h6" stroke="url(#s1-grad)" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M24 24m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0" stroke="url(#s1-grad)" strokeWidth="2.5" />
                <path d="M17 17l4 4M27 27l4 4M27 17l-4 4M17 27l4 4" stroke="url(#s1-grad)" strokeWidth="2" strokeLinecap="round" />
                <defs>
                    <linearGradient id="s1-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0284c7" /><stop offset="1" stopColor="#0ea5e9" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Laser Dentistry',
        short: 'Minimally invasive, faster healing, no scalpel needed.',
        desc: 'Our cutting-edge laser technology enables precise, minimally-invasive treatments with reduced pain and faster recovery — no scary drills or sutures.',
        tag: 'Most Popular',
        tagColor: 'blue',
    },
    {
        id: 'implants',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s2-grad)" opacity="0.15" />
                <rect x="19" y="10" width="10" height="16" rx="4" stroke="url(#s2-grad)" strokeWidth="2.5" />
                <path d="M16 26h16l-2 12H18L16 26z" stroke="url(#s2-grad)" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M21 22v4M27 22v4" stroke="url(#s2-grad)" strokeWidth="2" strokeLinecap="round" />
                <defs>
                    <linearGradient id="s2-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#d97706" /><stop offset="1" stopColor="#f59e0b" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Dental Implants',
        short: 'Permanent, natural-looking tooth replacements.',
        desc: 'Replace missing teeth with titanium implants that look, feel, and function exactly like natural teeth — a permanent, confident smile solution.',
        tag: 'Premium',
        tagColor: 'gold',
    },
    {
        id: 'rct',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s3-grad)" opacity="0.15" />
                <path d="M18 12c-3 2-5 5-5 9 0 3 1.5 5.5 3.5 7L19 38h10l2.5-10c2-1.5 3.5-4 3.5-7 0-4-2-7-5-9" stroke="url(#s3-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 20l3 3 3-3" stroke="url(#s3-grad)" strokeWidth="2" strokeLinecap="round" />
                <defs>
                    <linearGradient id="s3-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0d9488" /><stop offset="1" stopColor="#2dd4bf" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Root Canal (RCT)',
        short: 'Pain-free procedure to save your natural tooth.',
        desc: 'Modern RCT techniques make this once-feared procedure quick and pain-free. We preserve your natural tooth and eliminate infection in 1-3 sittings.',
        tag: 'Pain-Free',
        tagColor: 'blue',
    },
    {
        id: 'orthodontics',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s4-grad)" opacity="0.15" />
                <rect x="12" y="20" width="24" height="8" rx="4" stroke="url(#s4-grad)" strokeWidth="2.5" />
                <circle cx="18" cy="24" r="2" fill="url(#s4-grad)" />
                <circle cx="24" cy="24" r="2" fill="url(#s4-grad)" />
                <circle cx="30" cy="24" r="2" fill="url(#s4-grad)" />
                <path d="M14 24h20" stroke="url(#s4-grad)" strokeWidth="1.5" strokeDasharray="2 2" />
                <defs>
                    <linearGradient id="s4-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0284c7" /><stop offset="1" stopColor="#d97706" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Braces & Orthodontics',
        short: 'Metal, ceramic and invisible aligner options.',
        desc: 'Straighten your teeth with expert orthodontic care. We offer traditional braces, ceramic braces, and modern clear aligners for all ages.',
        tag: 'All Ages',
        tagColor: 'blue',
    },
    {
        id: 'cosmetic',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s5-grad)" opacity="0.15" />
                <path d="M14 28s2 6 10 6 10-6 10-6" stroke="url(#s5-grad)" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M16 18c1-2 3-3 5-3M27 15c2 0 4 1 5 3" stroke="url(#s5-grad)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="18" cy="21" r="3" stroke="url(#s5-grad)" strokeWidth="2" />
                <circle cx="30" cy="21" r="3" stroke="url(#s5-grad)" strokeWidth="2" />
                <defs>
                    <linearGradient id="s5-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#d97706" /><stop offset="1" stopColor="#0ea5e9" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Smile Makeover',
        short: 'Whitening, veneers & cosmetic bonding.',
        desc: 'Transform your smile with professional whitening, porcelain veneers, and cosmetic bonding. Trust our aesthetic dentistry expertise for a radiant, confident smile.',
        tag: 'Aesthetic',
        tagColor: 'gold',
    },
    {
        id: 'crowns',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s6-grad)" opacity="0.15" />
                <path d="M12 20l4 10h16l4-10-6 4-4-8-4 8-6-4z" stroke="url(#s6-grad)" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M16 30h16" stroke="url(#s6-grad)" strokeWidth="2" strokeLinecap="round" />
                <defs>
                    <linearGradient id="s6-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0f172a" /><stop offset="1" stopColor="#0284c7" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Crowns & Bridges',
        short: 'Durable restorations that look & feel natural.',
        desc: 'Restore damaged or missing teeth with precision-crafted ceramic crowns and bridges that blend seamlessly with your natural teeth for lasting protection.',
        tag: 'Restorative',
        tagColor: 'blue',
    },
    {
        id: 'pediatric',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s7-grad)" opacity="0.15" />
                <path d="M24 12c-4 0-7 3-7 7 0 2.5 1.2 4.7 3 6l1.5 8h5l1.5-8c1.8-1.3 3-3.5 3-6 0-4-3-7-7-7z" stroke="url(#s7-grad)" strokeWidth="2.5" strokeLinejoin="round" />
                <circle cx="21" cy="21" r="1.5" fill="url(#s7-grad)" />
                <circle cx="27" cy="21" r="1.5" fill="url(#s7-grad)" />
                <defs>
                    <linearGradient id="s7-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0ea5e9" /><stop offset="1" stopColor="#38bdf8" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Paediatric Dentistry',
        short: 'Gentle, child-friendly dental care for kids.',
        desc: 'Dr. Nilofer (specialist in Paedodontics) makes dental visits fun and stress-free for children. We build healthy habits from an early age.',
        tag: 'Specialist',
        tagColor: 'blue',
    },
    {
        id: 'gum',
        icon: (
            <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="url(#s8-grad)" opacity="0.15" />
                <path d="M12 30c3-8 6-10 12-10s9 2 12 10" stroke="url(#s8-grad)" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M18 26l-2 8M24 24v10M30 26l2 8" stroke="url(#s8-grad)" strokeWidth="2" strokeLinecap="round" />
                <defs>
                    <linearGradient id="s8-grad" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#d97706" /><stop offset="1" stopColor="#fbbf24" />
                    </linearGradient>
                </defs>
            </svg>
        ),
        title: 'Gum Treatment',
        short: 'Scaling, polishing & periodontal therapy.',
        desc: 'From routine scaling and polishing to advanced gum surgery, we treat gingivitis and periodontitis to restore your gum health and prevent tooth loss.',
        tag: 'Preventive',
        tagColor: 'gold',
    },
]

export default function Services() {
    const [active, setActive] = useState(null)

    return (
        <section id="services" className="services section" aria-label="Our dental services">
            <div className="container">
                <div className="services__header">
                    <div className="section-label">
                        <span>Our Services</span>
                    </div>
                    <h2 className="services__title">
                        Complete Dental Care <br />
                        <span className="services__title-accent">Under One Roof</span>
                    </h2>
                    <p className="services__subtitle">
                        From routine cleanings to complex implants — every service delivered with ​precision, care, and a gentle touch.
                    </p>
                </div>

                <div className="services__grid">
                    {SERVICES.map((svc, i) => (
                        <div
                            key={svc.id}
                            className={`service-card ${active === svc.id ? 'service-card--active' : ''}`}
                            style={{ animationDelay: `${i * 0.07}s` }}
                            onClick={() => setActive(active === svc.id ? null : svc.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && setActive(active === svc.id ? null : svc.id)}
                            aria-expanded={active === svc.id}
                            id={`service-${svc.id}`}
                        >
                            <div className="service-card__tag-row">
                                <span className={`badge badge-${svc.tagColor}`}>{svc.tag}</span>
                            </div>
                            <div className="service-card__icon">{svc.icon}</div>
                            <h3 className="service-card__title">{svc.title}</h3>
                            <p className="service-card__short">{svc.short}</p>
                            <div className={`service-card__details ${active === svc.id ? 'open' : ''}`}>
                                <p className="service-card__desc">{svc.desc}</p>
                                <a
                                    href="tel:+919311289955"
                                    className="btn btn-primary service-card__cta"
                                    onClick={(e) => e.stopPropagation()}
                                    aria-label={`Book ${svc.title}`}
                                >
                                    Book This Service →
                                </a>
                            </div>
                            <div className="service-card__expand-hint" aria-hidden="true">
                                <svg
                                    width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    style={{ transform: active === svc.id ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}
                                >
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="services__footer">
                    <p>Not sure which treatment is right for you?</p>
                    <a
                        href="tel:+919311289955"
                        className="btn btn-outline-blue"
                        id="services-call-btn"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                        </svg>
                        Call for a Free Consultation
                    </a>
                </div>
            </div>
        </section>
    )
}
