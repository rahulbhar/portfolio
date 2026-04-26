import { useInView } from '../hooks/useInView'
import { profile, specialties } from '../data/portfolio'

export default function About() {
  const [ref, isVisible] = useInView()

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-8">
            Who I Am
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed mb-12 max-w-3xl">
            {profile.summary}
          </p>

          <h3 className="text-sm font-semibold text-navy-800 uppercase tracking-widest mb-5">
            Specialties
          </h3>
          <div className="flex flex-wrap gap-3">
            {specialties.map((s) => (
              <span
                key={s}
                className="px-4 py-1.5 bg-navy-800 text-navy-100 rounded-full text-sm font-medium border border-navy-700 hover:bg-navy-700 transition-colors"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
