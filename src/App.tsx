import { useState, useEffect } from 'react'
import { portfolioData } from './data/portfolioData'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { WorkSection } from './components/WorkSection'
import { TechStack } from './components/TechStack'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { AiAssistant } from './components/AiAssistant'

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    const saved = window.localStorage.getItem('portfolio-theme')
    if (saved) return saved === 'dark'
    return true
  })

  const [isAiOpen, setIsAiOpen] = useState<boolean>(false)

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [isDark])

  const { profile, projects, techCategories, services, socials, aiResponses, stats } =
    portfolioData

  return (
    <div className="page-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-spotlight" aria-hidden="true" />

      <Navbar
        name={profile.name}
        initials={profile.initials}
        location={profile.location}
        email={profile.email}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenAi={() => setIsAiOpen(true)}
        stats={stats}
      />

      <main className="page-main">
        <Hero
          name={profile.name}
          role={profile.role}
          location={profile.location}
          bio={profile.heroBio}
          avatar={profile.avatar}
          targetRoles={profile.targetRoles}
          education={profile.education}
          stats={profile.aboutStats}
          socials={socials}
          onOpenAi={() => setIsAiOpen(true)}
        />

        <WorkSection projects={projects} />

        <TechStack categories={techCategories} />

        <AboutSection
          bio={profile.aboutBio}
          services={services}
          story={profile.aboutStory}
          pillars={profile.aboutPillars}
          education={profile.education}
        />

        <ContactSection
          email={profile.email}
          location={profile.location}
          socials={socials}
          onOpenAi={() => setIsAiOpen(true)}
        />
      </main>

      <Footer name={profile.name} />

      <AiAssistant
        name={profile.name}
        email={profile.email}
        responses={aiResponses}
        isOpen={isAiOpen}
        onToggle={() => setIsAiOpen((prev) => !prev)}
        onClose={() => setIsAiOpen(false)}
      />
    </div>
  )
}

export default App
