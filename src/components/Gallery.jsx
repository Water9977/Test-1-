import './Gallery.css'

const IMAGES = [
    { src: '/images/clinic.png', alt: 'Advanced Treatment Room', label: 'Advanced Treatment Room' },
    { src: '/images/hero-bg.png', alt: 'Modern Reception', label: 'Premium Reception' },
    { src: '/images/doctor.png', alt: 'Dr. Nilofer Hossain', label: 'Dr. Nilofer Hossain' },
    { src: '/images/hero-alt.png', alt: 'Consultation Suite', label: 'Consultation Suite' },
    { src: '/images/hero-alt2.png', alt: 'Patient Comfort Zone', label: 'Patient Comfort Zone' },
]

export default function Gallery() {
    return (
        <section id="gallery" className="gallery section" aria-label="Clinic photo gallery">
            <div className="container">
                <div className="gallery__header">
                    <div className="section-label">
                        <span>Clinic Tour</span>
                    </div>
                    <h2 className="gallery__title">Take a Look <span className="gallery__title-accent">Around</span></h2>
                    <p className="gallery__subtitle">
                        Step into Noida's most comfortable dental space, designed for your relaxation and clinical excellence.
                    </p>
                </div>

                <div className="gallery__grid">
                    {IMAGES.map((img, i) => (
                        <div key={i} className={`gallery__item gallery__item--${i + 1} anim-fade-up`} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="gallery__img-wrap">
                                <img src={img.src} alt={img.alt} className="gallery__img" loading="lazy" />
                                <div className="gallery__overlay">
                                    <span className="gallery__label">{img.label}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
