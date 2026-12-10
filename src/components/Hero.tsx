import React from 'react'
import { motion } from 'motion/react'
import type { AboutStat, SocialLink } from '../data/portfolioData'
import { Icon } from './Icons'

interface HeroProps {
  name: string
  role: string
  location: string
  bio: string
  avatar?: string
  targetRoles?: string
  education?: string
  stats?: AboutStat[]
  socials: SocialLink[]
  onOpenAi: () => void
}

export const Hero: React.FC<HeroProps> = ({
  name,
  role,
  location,
  bio,
  avatar = '/profile.jpg',
  targetRoles,
  education,
  stats = [],
  socials,
  onOpenAi,
}) => {
  const quickSocials = socials.filter((s) => s.name !== 'mail')

  return (
    <section className="hero-section" id="top">
      <div className="container">
        <div className="hero-grid">
          {/* Left editorial column */}
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{location}</span>
              {targetRoles && (
                <>
                  <span className="badge-sep" aria-hidden="true">/</span>
                  <span className="hero-badge-muted">Backend, Full-Stack &amp; AI</span>
                </>
              )}
            </div>

            <h1 className="hero-title">
              Architecting resilient backend systems &amp; applied AI tools.
            </h1>

            <p className="hero-lead">{bio}</p>

            <div className="hero-cta-row">
              <a href="#work" className="btn btn-primary">
                <span>View Selected Work</span>
                <Icon name="arrow" size={15} />
              </a>

              <a href="#contact" className="btn btn-secondary">
                <span>Get in Touch</span>
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={onOpenAi}
              >
                <Icon name="spark" size={14} />
                <span>Ask My AI</span>
              </button>
            </div>

            {stats.length > 0 && (
              <div className="hero-metrics" aria-label="Key engineering metrics">
                {stats.map((item) => (
                  <div key={item.label} className="hero-metric">
                    <span className="hero-metric-val">{item.value}</span>
                    <span className="hero-metric-label">{item.label}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right structured engineer card */}
          <motion.aside
            className="hero-dossier-card"
            aria-label="Engineer profile summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dossier-card-header">
              <div className="dossier-avatar-wrap">
                <img
                  src={avatar}
                  alt={name}
                  width={68}
                  height={68}
                  loading="eager"
                />
              </div>
              <div className="dossier-identity">
                <div className="dossier-name-row">
                  <h2>{name}</h2>
                  <Icon name="verified" size={15} />
                </div>
                <p className="dossier-role">{role}</p>
              </div>
            </div>

            <dl className="dossier-spec-grid">
              <div className="dossier-spec-row">
                <dt>Core Focus</dt>
                <dd>APIs, Distributed Systems, RAG &amp; AI Tooling</dd>
              </div>
              <div className="dossier-spec-row">
                <dt>Primary Stack</dt>
                <dd>TypeScript · Node.js · NestJS · Python · PostgreSQL · Redis</dd>
              </div>
              {education && (
                <div className="dossier-spec-row">
                  <dt>Education</dt>
                  <dd>{education}</dd>
                </div>
              )}
              <div className="dossier-spec-row">
                <dt>Environment</dt>
                <dd className="mono-inline">Arch Linux · Omarchy · Hyprland · Docker</dd>
              </div>
            </dl>

            <div className="dossier-card-footer">
              <div className="dossier-socials">
                {quickSocials.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="dossier-social-btn"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <Icon name={link.name} size={15} />
                  </a>
                ))}
              </div>

              <a href="#contact" className="dossier-availability">
                <span className="status-dot" aria-hidden="true" />
                <span>Open for opportunities</span>
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
