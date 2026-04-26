import { experiences } from '../data/portfolio'
import TimelineItem from './TimelineItem'

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-navy-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
          Career
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          Experience
        </h2>

        <div className="relative border-l-2 border-navy-700 ml-2">
          {experiences.map((exp, i) => (
            <TimelineItem
              key={exp.id}
              {...exp}
              delay={i * 80}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
