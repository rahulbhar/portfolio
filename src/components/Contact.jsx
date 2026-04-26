import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline'
import { useInView } from '../hooks/useInView'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [ref, isVisible] = useInView()

  return (
    <section id="contact" className="py-20 bg-navy-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          ref={ref}
          className={`animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
            Reach Out
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-navy-200 text-lg mb-10 max-w-lg mx-auto">
            Open to collaborations, freelance projects, and interesting conversations
            about UX design.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-10">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center justify-center gap-2 text-navy-200 hover:text-accent transition-colors text-sm"
            >
              <EnvelopeIcon className="w-5 h-5" />
              {profile.email}
            </a>
            <a
              href={`tel:+91${profile.phone}`}
              className="flex items-center justify-center gap-2 text-navy-200 hover:text-accent transition-colors text-sm"
            >
              <PhoneIcon className="w-5 h-5" />
              +91 {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-navy-200 hover:text-accent transition-colors text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              linkedin.com/in/rahulbhar
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-lg transition-colors duration-200"
            >
              <EnvelopeIcon className="w-5 h-5" />
              Send Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-accent text-accent hover:bg-accent hover:text-white font-semibold rounded-lg transition-colors duration-200"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
