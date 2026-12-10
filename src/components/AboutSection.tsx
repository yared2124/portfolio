import React from 'react'
import type { AboutPillar } from '../data/portfolioData'

interface AboutSectionProps {
  bio: string
  services: string[]
  story?: string[]
  pillars?: AboutPillar[]
  education?: string
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  bio,
  services,
  story = [],
  pillars = [],
  education,
}) => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="section-eyebrow">03 / ABOUT &amp; APPROACH</span>
            <h2 className="section-title">Systems thinking meets applied AI.</h2>
          </div>
          <p className="section-subtitle">{bio}</p>
        </div>

        <div className="about-bento">
          {/* Left summary panel */}
          <div className="bento-card about-summary-card">
            <div className="terminal-pill">
              <span className="terminal-dollar" aria-hidden="true">$</span>
              <code>arch-linux // omarchy // hyprland // terminal-first</code>
            </div>

            {education && (
              <div className="about-meta-block">
                <span className="meta-label-xs">EDUCATION</span>
                <p className="about-meta-text">{education}</p>
              </div>
            )}

            <div className="about-meta-block">
              <span className="meta-label-xs">CORE CAPABILITIES</span>
              <div className="tag-list">
                {services.map((service) => (
                  <span key={service} className="tag-chip">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right narrative cards */}
          <div className="about-story-stack">
            {story.map((paragraph, idx) => (
              <div key={idx} className="bento-card about-story-card">
                <span className="meta-label-xs">
                  {String(idx + 1).padStart(2, '0')} /{' '}
                  {idx === 0
                    ? 'WORKFLOW & FOCUS'
                    : idx === 1
                      ? 'RECENT SYSTEMS'
                      : 'CURRENT TRAJECTORY'}
                </span>
                <p>{paragraph}</p>
              </div>
            ))}
          </div>
        </div>

        {pillars.length > 0 && (
          <div className="pillars-grid">
            {pillars.map((pillar) => (
              <div key={pillar.number} className="bento-card pillar-card">
                <span className="pillar-index">{pillar.number}</span>
                <h3 className="pillar-heading">{pillar.title}</h3>
                <p className="pillar-body">{pillar.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
