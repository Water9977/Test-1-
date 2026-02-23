import { useEffect, useRef, useState } from 'react'
import './Stats.css'

function useCountUp(target, duration, start) {
    const [count, setCount] = useState(0)
    useEffect(() => {
        if (!start) return
        let raf
        const startTime = performance.now()
        const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [target, duration, start])
    return count
}

const STATS = [
    { value: 4.9, suffix: '★', label: 'Google Rating', sub: 'Rated 4.9 across platforms', icon: '⭐', isDecimal: true },
    { value: 958, suffix: '+', label: 'Happy Patients', sub: 'Justdial verified reviews', icon: '😁', isDecimal: false },
    { value: 15, suffix: '+', label: 'Years Experience', sub: 'Trusted dental expertise', icon: '🏆', isDecimal: false },
    { value: 98, suffix: '%', label: 'Recommend Us', sub: 'Facebook patient survey', icon: '💯', isDecimal: false },
]

function StatCard({ stat, index }) {
    const ref = useRef(null)
    const [started, setStarted] = useState(false)
    const displayVal = useCountUp(
        stat.isDecimal ? 49 : stat.value,
        1800,
        started
    )

    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setStarted(true); obs.disconnect() }
        }, { threshold: 0.4 })
        if (ref.current) obs.observe(ref.current)
        return () => obs.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            className="stat-card"
            style={{ animationDelay: `${index * 0.12}s` }}
        >
            <div className="stat-card__icon">{stat.icon}</div>
            <div className="stat-card__num">
                {stat.isDecimal
                    ? (displayVal / 10).toFixed(1)
                    : displayVal.toLocaleString()}
                <span className="stat-card__suffix">{stat.suffix}</span>
            </div>
            <div className="stat-card__label">{stat.label}</div>
            <div className="stat-card__sub">{stat.sub}</div>
        </div>
    )
}

export default function Stats() {
    return (
        <section className="stats-section" aria-label="Clinic statistics">
            <div className="container">
                <div className="stats-grid">
                    {STATS.map((stat, i) => (
                        <StatCard key={i} stat={stat} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
