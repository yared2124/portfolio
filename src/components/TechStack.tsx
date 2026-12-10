import React, { useState, useEffect, useMemo } from 'react'
import type { TechCategory, TechItem } from '../data/portfolioData'
import { TechIcon } from './TechIcons'

interface TechStackProps {
  categories: TechCategory[]
}

export const TechStack: React.FC<TechStackProps> = ({ categories }) => {
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768 && categories.length > 0) {
      return categories[0].id
    }
    return 'all'
  })

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768 && activeTab === 'all' && categories.length > 0) {
        setActiveTab(categories[0].id)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [categories, activeTab])

  const allItems: TechItem[] = useMemo(
    () => categories.flatMap((cat) => cat.items),
    [categories]
  )

  const displayedItems = useMemo(() => {
    if (activeTab === 'all') return allItems
    return categories.find((c) => c.id === activeTab)?.items ?? allItems
  }, [activeTab, categories, allItems])

  return (
    <section className="section" id="stack">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="section-eyebrow">02 / TECHNICAL STACK</span>
            <h2 className="section-title">Tools &amp; technologies I ship with daily.</h2>
          </div>
          <p className="section-subtitle">
            End-to-end engineering toolkit spanning backend runtimes, relational and in-memory data stores, frontend frameworks, and Linux infrastructure.
          </p>
        </div>

        <div className="stack-tabs" role="tablist" aria-label="Filter technologies by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`stack-tab stack-tab--all ${activeTab === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            <span>All</span>
            <span className="tab-count">{allItems.length}</span>
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeTab === cat.id}
              className={`stack-tab ${activeTab === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              <span>{cat.name.split('/')[0].trim()}</span>
              <span className="tab-count">{cat.items.length}</span>
            </button>
          ))}
        </div>

        <div className="stack-bento-grid">
          {displayedItems.map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="tech-tile">
              <div className="tech-tile-icon">
                <TechIcon name={item.icon} size={18} />
              </div>
              <div className="tech-tile-body">
                <span className="tech-tile-name">{item.name}</span>
                <span className="tech-tile-cat">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
