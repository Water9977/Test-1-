import './Doctor.css'

export default function Doctor() {
    return (
        <section id="doctor" className="doctor section" aria-label="About our doctor">
            <div className="container">
                <div className="doctor__layout">
                    {/* Card */}
                    <div className="doctor__card" aria-label="Dr. Nilofer Hossain profile">
                        <div className="doctor__img-wrap">
                            <div className="doctor__img-bg" aria-hidden="true" />
                            <img
                                src="/images/doctor.png"
                                alt="Dr. Nilofer Hossain"
                                className="doctor__img"
                                loading="lazy"
                            />
                            <div className="doctor__credentials">
                                <div className="credential-pill">BDS</div>
                                <div className="credential-pill">MDS</div>
                                <div className="credential-pill gold">Paedodontics</div>
                            </div>
                        </div>

                        <div className="doctor__info">
                            <div className="section-label">
                                <span>Meet Your Doctor</span>
                            </div>
                            <h2 className="doctor__name">Dr. Nilofer Hossain</h2>
                            <div className="doctor__qual">BDS, MDS — Specialist in Paedodontics & Preventive Dentistry</div>

                            <p className="doctor__bio">
                                With over 15 years of clinical experience, Dr. Nilofer Hossain has built Bliss Dental Care into Noida's most trusted dental practice. Her specialisation in Paedodontics means even the youngest patients leave with a smile, while her expertise in advanced restorative and cosmetic dentistry serves the entire family.
                            </p>
                            <p className="doctor__bio">
                                A compassionate, patient-first philosophy drives every consultation — she takes the time to understand your concerns, explain your options in plain language, and craft a treatment plan that genuinely fits your life.
                            </p>

                            <div className="doctor__stats">
                                <div className="doctor-stat">
                                    <div className="doctor-stat__num">15+</div>
                                    <div className="doctor-stat__label">Years Experience</div>
                                </div>
                                <div className="doctor-stat">
                                    <div className="doctor-stat__num">10K+</div>
                                    <div className="doctor-stat__label">Patients Treated</div>
                                </div>
                                <div className="doctor-stat">
                                    <div className="doctor-stat__num">4.9★</div>
                                    <div className="doctor-stat__label">Patient Rating</div>
                                </div>
                            </div>

                            <a
                                href="tel:+919311289955"
                                className="btn btn-primary doctor__cta"
                                id="doctor-call-btn"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                                </svg>
                                Book a Consultation
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
