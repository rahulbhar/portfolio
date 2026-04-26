import { useInView } from '../hooks/useInView'
import { MapPinIcon } from '@heroicons/react/24/outline'

export default function TimelineItem({ company, role, period, duration, location, description, isCurrent, delay = 0 }) {
  const [ref, isVisible] = useInView()

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${isVisible ? 'is-visible' : ''} relative pl-8 pb-10 last:pb-0`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span
        className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-accent -translate-x-1/2 ${
          isCurrent ? 'bg-accent animate-pulse' : 'bg-navy-900'
        }`}
      />

      <div className="flex flex-wrap items-start gap-2 mb-1">
        <h3 className="text-lg font-semibold text-white">{company}</h3>
        {isCurrent && (
          <span className="text-xs bg-accent text-white px-2 py-0.5 rounded-full font-medium">
            Current
          </span>
        )}
      </div>

      <p className="text-accent font-medium text-sm mb-1">{role}</p>

      <p className="text-navy-200 text-xs font-mono mb-2 flex flex-wrap items-center gap-2">
        <span>{period}</span>
        <span className="text-navy-600">·</span>
        <span>{duration}</span>
        {location && (
          <>
            <span className="text-navy-600">·</span>
            <span className="flex items-center gap-0.5">
              <MapPinIcon className="w-3 h-3" />
              {location}
            </span>
          </>
        )}
      </p>

      <p className="text-navy-200 text-sm leading-relaxed">{description}</p>
    </div>
  )
}
