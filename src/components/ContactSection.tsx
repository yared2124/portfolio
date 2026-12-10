import React, { useState } from 'react'
import type { SocialLink } from '../data/portfolioData'
import { Icon } from './Icons'

interface ContactSectionProps {
  email: string
  location: string
  socials: SocialLink[]
  onOpenAi: () => void
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  email,
  location,
  socials,
  onOpenAi,
}) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-panel-top">
            <div className="contact-copy">
              <span className="section-eyebrow">04 / CONTACT</span>
              <h2 className="contact-heading">Let&apos;s build something reliable together.</h2>
              <p className="contact-desc">
                Open to remote backend, full-stack, and applied AI engineering roles, internships, and select contract engagements.
              </p>
            </div>

            <div className="contact-meta-cards">
              <div className="contact-meta-chip">
                <span className="meta-label-xs">STATUS</span>
                <span className="status-inline">
                  <span className="status-dot" aria-hidden="true" />
                  {location}
                </span>
              </div>
              <div className="contact-meta-chip">
                <span className="meta-label-xs">RESPONSE</span>
                <span>Usually within 24 hours</span>
              </div>
            </div>
          </div>

          <div className="contact-email-bar">
            <div className="contact-email-left">
              <Icon name="mail" size={16} />
              <a href={`mailto:${email}`} className="contact-email-address">
                {email}
              </a>
            </div>

            <div className="contact-email-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopy}
              >
                {copied ? 'Copied ✓' : 'Copy Email'}
              </button>
              <a href={`mailto:${email}`} className="btn btn-primary btn-sm">
                <span>Send Email</span>
                <Icon name="arrow" size={14} />
              </a>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={onOpenAi}
              >
                <Icon name="spark" size={13} />
                <span>Ask AI</span>
              </button>
            </div>
          </div>

          <div className="contact-channels" aria-label="Social links">
            {socials.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="channel-card"
              >
                <div className="channel-card-left">
                  <Icon name={link.name} size={16} />
                  <span>{link.label}</span>
                </div>
                <Icon name="arrow" size={14} className="channel-arrow" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
