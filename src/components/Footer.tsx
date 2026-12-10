import React from 'react'

interface FooterProps {
  name: string
}

const CURRENT_YEAR = new Date().getFullYear()

export const Footer: React.FC<FooterProps> = ({ name }) => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {CURRENT_YEAR} {name}. Engineered with React, TypeScript &amp; Applied AI.</span>
        <a href="#top" className="footer-top-link">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
