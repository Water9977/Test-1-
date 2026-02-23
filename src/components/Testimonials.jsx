import { useRef, useState, useEffect } from 'react'
import './Testimonials.css'

const REVIEWS = [
    {
        id: 1,
        name: 'Priya Sharma',
        initials: 'PS',
        color: '#1A6FA8',
        rating: 5,
        date: 'January 2025',
        service: 'Dental Implants',
        text: 'Absolutely world-class experience! Dr. Nilofer is incredibly skilled and patient. My dental implant procedure was painless and the clinic is spotlessly clean. I was terrified of dentists before, but now I actually look forward to my appointments. 10/10 would recommend!',
    },
    {
        id: 2,
        name: 'Rahul Mehta',
        initials: 'RM',
        color: '#0E6B8A',
        rating: 5,
        date: 'December 2024',
        service: 'Root Canal Treatment',
        text: 'Had a root canal done here and I was shocked at how painless it was! The doctor explained every step and made me feel completely at ease. The clinic is very modern and hygienic. Prices are reasonable for the quality of care you get. Highly recommended!',
    },
    {
        id: 3,
        name: 'Sunita Verma',
        initials: 'SV',
        color: '#C9973B',
        rating: 5,
        date: 'November 2024',
        service: 'Teeth Whitening',
        text: 'Went in for teeth whitening after my friend\'s recommendation — the results are stunning! My smile is 5 shades brighter and the treatment was comfortable throughout. Dr. Nilofer gives genuinely honest advice and doesn\'t push unnecessary treatments. Love this clinic!',
    },
    {
        id: 4,
        name: 'Amit Singh',
        initials: 'AS',
        color: '#155A8C',
        rating: 5,
        date: 'October 2024',
        service: 'Braces',
        text: 'My daughter has been getting orthodontic treatment here and the transformation in 8 months is incredible. Dr. Nilofer is fantastic with kids — gentle, fun, and very thorough. The clinic is always clean and well-organized. Staff is warm and professional.',
    },
    {
        id: 5,
        name: 'Kavya Nair',
        initials: 'KN',
        color: '#1A8A6F',
        rating: 5,
        date: 'September 2024',
        service: 'Laser Dentistry',
        text: 'I had laser treatment for gum issues and the difference is night and day. No pain during or after the procedure and recovery was so fast. The clinic has genuinely state-of-the-art equipment. Dr. Nilofer is brilliant — knowledgeable, caring, and very professional.',
    },
    {
        id: 6,
        name: 'Vikram Joshi',
        initials: 'VJ',
        color: '#8A1515',
        rating: 5,
        date: 'August 2024',
        service: 'Crown & Bridge',
        text: 'Got a crown fitted here after a crown elsewhere failed. The quality of work here is on a completely different level — precise fit, natural look, and no sensitivity at all. Bliss Dental Care is exactly what the name promises. A truly blissful dental experience!',
    },
]

function StarRow({ count = 5 }) {
    return (
        <div className="star-row" aria-label={`${count} out of 5 stars`}>
            {Array.from({ length: count }).map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#F5A623" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
            ))}
        </div>
    )
}

export default function Testimonials() {
    const [isPaused, setIsPaused] = useState(false)
    const timerRef = useRef(null)

    // Duplicate reviews for seamless loop
    const reviewsSet = [...REVIEWS, ...REVIEWS, ...REVIEWS]

    const handleInteraction = (pause) => {
        setIsPaused(pause)

        // On mobile, if paused by a tap, ensure it resumes after a while 
        // if no further interaction happens
        if (pause) {
            if (timerRef.current) clearTimeout(timerRef.current)
            timerRef.current = setTimeout(() => {
                setIsPaused(false)
            }, 5000) // Resume after 5s of inactivity
        }
    }

    return (
        <section id="testimonials" className="testimonials section" aria-label="Patient testimonials">
            <div className="container">
                {/* Header */}
                <div className="testimonials__header">
                    <div className="section-label">
                        <span>Patient Reviews</span>
                    </div>
                    <h2 className="testimonials__title">
                        What Our Patients <span className="testimonials__title-accent">Say About Us</span>
                    </h2>

                    {/* Aggregate rating */}
                    <div className="testimonials__aggregate">
                        <div className="agg-score">4.9</div>
                        <div className="agg-info">
                            <StarRow />
                            <p>Based on <strong>958+ reviews</strong> across Google, JustDial & Practo</p>
                        </div>
                        <div className="agg-badges">
                            <div className="agg-badge">
                                <img src="https://www.gstatic.com/marketing-cms/assets/images/7d/ad/61bf0894466baf9fdc80f1e4aae6/g.webp" alt="Google" style={{ width: 20, height: 20, borderRadius: 4 }} onError={(e) => { e.target.style.display = 'none' }} />
                                <span>4.9 Google</span>
                            </div>
                            <div className="agg-badge">
                                <span className="agg-badge-dot" style={{ background: '#FF6820' }} />
                                <span>5.0 Practo</span>
                            </div>
                            <div className="agg-badge">
                                <span className="agg-badge-dot" style={{ background: '#E63946' }} />
                                <span>4.9 JustDial</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Continuous Marquee Track */}
                <div
                    className={`marquee-container ${isPaused ? 'paused' : ''}`}
                    onMouseEnter={() => handleInteraction(true)}
                    onMouseLeave={() => handleInteraction(false)}
                    onTouchStart={() => handleInteraction(true)}
                    onTouchEnd={() => handleInteraction(true)}
                    onClick={() => handleInteraction(true)}
                >
                    <div className="marquee-track">
                        {reviewsSet.map((review, i) => (
                            <div
                                key={`${review.id}-${i}`}
                                className="review-card"
                                role="listitem"
                            >
                                <div className="review-card__header">
                                    <div className="review-avatar" style={{ background: review.color }}>
                                        {review.initials}
                                    </div>
                                    <div className="review-meta">
                                        <div className="review-name">{review.name}</div>
                                        <div className="review-service">{review.service}</div>
                                    </div>
                                    <div className="review-date">{review.date}</div>
                                </div>
                                <StarRow />
                                <blockquote className="review-text">
                                    <svg className="quote-icon" viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                    </svg>
                                    {review.text}
                                </blockquote>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Better CTA */}
                <div className="testimonials__footer">
                    <a
                        href="https://www.google.com/search?q=Bliss+Dental+Care+Noida+reviews"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-blue"
                    >
                        View all 958+ reviews on Google
                    </a>
                </div>

                {/* Trust badges */}
                <div className="testimonials__trust">
                    <div className="trust-item">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A6FA8" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        <span>NABH Standards</span>
                    </div>
                    <div className="trust-item">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A6FA8" strokeWidth="2">
                            <circle cx="12" cy="8" r="4" /><path d="M6 20v-2a6 6 0 0112 0v2" />
                        </svg>
                        <span>10,000+ Happy Patients</span>
                    </div>
                    <div className="trust-item">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A6FA8" strokeWidth="2">
                            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" />
                        </svg>
                        <span>Rated #1 in Sector 61</span>
                    </div>
                    <div className="trust-item">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A6FA8" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>15+ Years Experience</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
