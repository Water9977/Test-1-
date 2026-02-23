import './Hero.css'

const HERO_IMAGE = '/images/hero-bg.png'

export default function Hero() {
    return (
        <section id="home" className="hero" aria-label="Hero section">
            {/* Background */}
            <div className="hero__bg">
                <img
                    src={HERO_IMAGE}
                    alt="Modern dental clinic interior"
                    className="hero__bg-img"
                    loading="eager"
                />
                <div className="hero__bg-overlay" />
                <div className="hero__bg-gradient" />
            </div>

            {/* Floating orbs */}
            <div className="hero__orb hero__orb--1" aria-hidden="true" />
            <div className="hero__orb hero__orb--2" aria-hidden="true" />

            <div className="container hero__content">
                {/* Badge */}
                <div className="badge badge-white anim-fade-up anim-delay-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    Rated 4.9 ★ — 958+ Patients Trust Us
                </div>

                {/* Headline */}
                <h1 className="hero__headline anim-fade-up anim-delay-2">
                    Your Perfect Smile<br />
                    <span className="hero__headline-accent">Starts Here</span>
                </h1>

                {/* Sub */}
                <p className="hero__sub anim-fade-up anim-delay-3">
                    Expert dental care under <strong>Dr. Nilofer Hossain</strong> (BDS, MDS) — combining
                    advanced laser dentistry with a gentle, pain-free approach that patients love.
                </p>

                {/* CTA Row */}
                <div className="hero__cta-row anim-fade-up anim-delay-4">
                    <a
                        href="tel:+919311289955"
                        className="btn btn-gold hero__cta-primary"
                        id="hero-call-btn"
                        aria-label="Call Bliss Dental Care"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                        </svg>
                        Call Now — Free Consultation
                    </a>
                    <a
                        href="https://www.google.com/maps/place/Bliss+Dental+Care/@28.5975153,77.3675469,17z"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        id="hero-directions-btn"
                        aria-label="Get directions to Bliss Dental Care"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="3 11 22 2 13 21 11 13 3 11" />
                        </svg>
                        Get Directions
                    </a>
                </div>

                {/* Trust row */}
                <div className="hero__trust anim-fade-up anim-delay-5">
                    {[
                        { icon: '🏥', label: '15 Years', sub: 'in healthcare' },
                        { icon: '😁', label: '10,000+', sub: 'smiles transformed' },
                        { icon: '⚡', label: 'Laser', sub: 'dentistry' },
                        { icon: '🦷', label: 'Painless', sub: 'procedures' },
                    ].map((item, i) => (
                        <div key={i} className="hero__trust-item">
                            <span className="hero__trust-icon">{item.icon}</span>
                            <div>
                                <div className="hero__trust-label">{item.label}</div>
                                <div className="hero__trust-sub">{item.sub}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="hero__scroll" aria-hidden="true">
                <div className="hero__scroll-dot" />
            </div>
        </section>
    )
}
