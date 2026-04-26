import { EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-center px-4"
    >
      <div className="max-w-3xl mx-auto">
        <p className="text-accent font-mono text-sm tracking-widest uppercase mb-4 opacity-80">
          Portfolio
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-4">
          {profile.name}
        </h1>
        <p className="text-xl sm:text-2xl text-navy-200 font-light mb-3">
          {profile.title}
        </p>
        <p className="text-navy-200 text-sm mb-8 flex items-center justify-center gap-1.5">
          <MapPinIcon className="w-4 h-4 inline-block" />
          {profile.location}
        </p>
        <p className="text-navy-100 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed opacity-80">
          {profile.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-colors duration-200"
          >
            <EnvelopeIcon className="w-5 h-5" />
            Email Me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-accent text-accent hover:bg-accent hover:text-white font-semibold rounded-lg transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            View LinkedIn
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-navy-200 hover:text-accent transition-colors animate-bounce-slow"
        aria-label="Scroll down"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </a>
    </section>
  )
}
