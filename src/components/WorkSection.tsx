import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import type { Project } from '../data/portfolioData'
import { Icon } from './Icons'

interface WorkSectionProps {
  projects: Project[]
}

function getPreviewHost(project: Project): string {
  const url = project.liveUrl || project.githubUrl
  if (!url) return project.title.toLowerCase().replace(/\s+/g, '-')
  try {
    const parsed = new URL(url)
    return `${parsed.host}${parsed.pathname === '/' ? '' : parsed.pathname}`.slice(0, 44)
  } catch {
    return project.title.toLowerCase()
  }
}

function getLiveActionLabel(liveUrl: string): string {
  if (liveUrl.includes('linkedin')) return 'Watch Demo'
  if (liveUrl.includes('t.me')) return 'Launch Bot'
  return 'Live Demo'
}

export const WorkSection: React.FC<WorkSectionProps> = ({ projects }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const toggleDetails = (title: string) => {
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }))
  }

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="section-eyebrow">01 / SELECTED WORK</span>
            <h2 className="section-title">Systems &amp; products built for real load.</h2>
          </div>
          <p className="section-subtitle">
            Production backend engines, developer platforms, enterprise ERPs, and applied AI tools designed with clean architecture and measurable latency.
          </p>
        </div>

        <div className="projects-stack">
          {projects.map((project, index) => {
            const isOpen = Boolean(expanded[project.title])

            return (
              <motion.article
                key={project.title}
                className="project-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Crisp framed browser window with un-obscured screenshot */}
                <div className="project-media-col">
                  <div className="browser-frame">
                    <div className="browser-chrome" aria-hidden="true">
                      <div className="browser-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="browser-url">{getPreviewHost(project)}</span>
                    </div>

                    <div className="browser-viewport">
                      {project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} interface preview`}
                          loading={index === 0 ? 'eager' : 'lazy'}
                        />
                      ) : (
                        <div className="browser-fallback">{project.number}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Structured engineering spec column */}
                <div className="project-body-col">
                  <div className="project-meta">
                    <span className="project-num">{project.number}</span>
                    <span className="meta-dot" aria-hidden="true">·</span>
                    <span className="project-year">{project.year}</span>
                    <span className="meta-dot" aria-hidden="true">·</span>
                    <span className="project-category">{project.type}</span>
                    {project.status && (
                      <span className="project-status-badge">
                        <span className="status-dot" aria-hidden="true" />
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  {project.timeline && (
                    <p className="project-timeline-note">Timeline: {project.timeline}</p>
                  )}

                  {project.extendedDescription && project.extendedDescription.length > 0 && (
                    <div className="project-accordion">
                      <button
                        type="button"
                        className={`accordion-trigger ${isOpen ? 'is-open' : ''}`}
                        onClick={() => toggleDetails(project.title)}
                        aria-expanded={isOpen}
                      >
                        <span>
                          {isOpen ? 'Hide engineering highlights' : 'Architecture & highlights'}
                        </span>
                        <Icon name={isOpen ? 'close' : 'plus'} size={13} />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="accordion-content"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <ul className="highlights-list">
                              {project.extendedDescription.map((point, i) => (
                                <li key={i}>
                                  <span className="highlight-idx">
                                    {String(i + 1).padStart(2, '0')}
                                  </span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-cta-row">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <span>{getLiveActionLabel(project.liveUrl)}</span>
                        <Icon name="external" size={13} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <Icon name="github" size={14} />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
