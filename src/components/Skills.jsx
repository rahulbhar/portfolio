import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { topSkills, languages } from '../data/portfolio'

function SkillBar({ name, level, animate }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-1.5">
        <span className="text-white text-sm font-medium">{name}</span>
        <span className="text-navy-200 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
          style={{ width: animate ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, isVisible] = useInView()

  return (
    <section id="skills" className="py-20 bg-navy-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
          Expertise
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          Skills &amp; Languages
        </h2>

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-12 animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
        >
          <div>
            <h3 className="text-sm font-semibold text-navy-200 uppercase tracking-widest mb-6">
              Top Skills
            </h3>
            {topSkills.map((skill) => (
              <SkillBar key={skill.name} {...skill} animate={isVisible} />
            ))}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-navy-200 uppercase tracking-widest mb-6">
              Languages
            </h3>
            <div className="flex flex-wrap gap-3">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="flex items-center gap-2 px-5 py-2.5 bg-navy-900 text-white rounded-full text-sm font-medium border border-navy-700"
                >
                  <span className="text-base">🌐</span>
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
