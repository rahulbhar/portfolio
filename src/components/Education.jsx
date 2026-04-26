import { useInView } from '../hooks/useInView'
import { education } from '../data/portfolio'
import { AcademicCapIcon } from '@heroicons/react/24/outline'

function EducationCard({ shortName, institution, degree, field, period }, i) {
  const [ref, isVisible] = useInView()
  return (
    <div
      key={shortName}
      ref={ref}
      className={`animate-on-scroll ${isVisible ? 'is-visible' : ''} bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow`}
      style={{ transitionDelay: `${i * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-navy-100 rounded-xl flex items-center justify-center">
          <AcademicCapIcon className="w-5 h-5 text-navy-800" />
        </div>
        <div>
          <h3 className="font-bold text-navy-900 text-lg">{shortName}</h3>
          <p className="text-slate-500 text-xs mb-2">{institution}</p>
          <p className="text-navy-800 font-semibold text-sm">{degree}</p>
          <p className="text-slate-600 text-sm">{field}</p>
          <p className="text-accent font-mono text-xs mt-2">{period}</p>
        </div>
      </div>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
          Academic Background
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-10">
          Education
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, i) => EducationCard(edu, i))}
        </div>
      </div>
    </section>
  )
}
