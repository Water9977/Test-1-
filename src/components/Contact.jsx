import './Contact.css'

const HOURS = [
    { days: 'Monday – Friday', time: '10:00 AM – 8:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 6:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 2:00 PM' },
]

const MAPS_URL = 'https://maps.app.goo.gl/KinTmZdnnCN6Lmv79'

export default function Contact() {
    return (
        <section id="contact" className="contact section" aria-label="Contact and location">
            <div className="container">
                <div className="contact__header">
                    <div className="section-label">
                        <span>Find Us</span>
                    </div>
                    <h2 className="contact__title">
                        Visit <span className="contact__title-accent">Bliss Dental Care</span>
                    </h2>
                    <p className="contact__subtitle">
                        Conveniently located in the heart of Sector 61, Noida — easy to reach from all major areas.
                    </p>
                </div>

                <div className="contact__grid">
                    {/* Info panel */}
                    <div className="contact__info">
                        {/* Address */}
                        <div className="contact-block">
                            <div className="contact-block__icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                                </svg>
                            </div>
                            <div>
                                <div className="contact-block__label">Address</div>
                                <div className="contact-block__value">C-101, Basement, Sector 61<br />Noida, Uttar Pradesh 201307</div>
                                <a
                                    href={MAPS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-block__link"
                                    id="get-directions-btn"
                                >
                                    Get Directions →
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="contact-block">
                            <div className="contact-block__icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                                </svg>
                            </div>
                            <div>
                                <div className="contact-block__label">Phone</div>
                                <a href="tel:+919311289955" className="contact-block__value contact-block__phone" id="contact-call-btn">
                                    +91 93112 89955
                                </a>
                                <div className="contact-block__sub">Call or WhatsApp us</div>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="contact-block">
                            <div className="contact-block__icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                </svg>
                            </div>
                            <div style={{ flex: 1 }}>
                                <div className="contact-block__label">Opening Hours</div>
                                <div className="hours-table">
                                    {HOURS.map((h) => (
                                        <div key={h.days} className="hours-row">
                                            <span>{h.days}</span>
                                            <span className="hours-time">{h.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="contact__actions">
                            <a href="tel:+919311289955" className="btn btn-primary" id="contact-primary-cta">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                                </svg>
                                Call Now: +91 93112 89955
                            </a>
                            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline-blue" id="contact-directions-cta">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="3 11 22 2 13 21 11 13 3 11" />
                                </svg>
                                Get Directions
                            </a>
                        </div>
                    </div>

                    {/* Map embed */}
                    <div className="contact__map-wrap">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5316766!2d77.360978!3d28.594476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45555555555%3A0x0!2sBliss%20Dental%20Care%2C%20C-101%2C%20Sector%2061%2C%20Noida!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Bliss Dental Care Location"
                            aria-label="Google Maps showing Bliss Dental Care location"
                        />
                        <a
                            href={MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="map-overlay-btn"
                            id="map-open-btn"
                        >
                            Open in Google Maps ↗
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
