import { useInView } from '../hooks/useInView'
import { certifications } from '../data/portfolio'
import { CheckBadgeIcon } from '@heroicons/react/24/solid'

export default function Certifications() {
  const [ref, isVisible] = useInView()

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
          Learning
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-10">
          Certifications
        </h2>
        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
        >
          {certifications.map((cert, i) => (
            <div
              key={cert}
              className="flex items-start gap-3 bg-slate-50 border-l-4 border-accent rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <CheckBadgeIcon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span className="text-navy-800 text-sm font-medium leading-snug">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
