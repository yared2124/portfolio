import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Icon } from './Icons'

interface AiAssistantProps {
  name: string
  email: string
  responses: Record<string, string>
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}

interface ChatTurn {
  role: 'user' | 'assistant'
  text: string
}

const SUGGESTIONS = [
  'What do you do?',
  'Are you available?',
  'What is your tech stack?',
  'Why AI?',
]

export const AiAssistant: React.FC<AiAssistantProps> = ({
  name,
  email,
  responses,
  isOpen,
  onToggle,
  onClose,
}) => {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<ChatTurn[]>([])
  const [isThinking, setIsThinking] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history, isThinking])

  useEffect(() => {
    if (!isOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 140)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  const handleAsk = async (query: string) => {
    const trimmed = query.trim()
    if (!trimmed || isThinking) return

    setHistory((prev) => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setIsThinking(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      })

      if (res.ok) {
        const data = await res.json()
        if (data?.reply) {
          setHistory((prev) => [
            ...prev,
            {
              role: 'assistant',
              text: String(data.reply).replace(/\*/g, '').replace(/ {2,}/g, ' '),
            },
          ])
          setIsThinking(false)
          return
        }
      }
    } catch {
      // Fallback for offline / local dev without Vercel edge runtime
    }

    const lower = trimmed.toLowerCase()
    let reply = responses[lower]

    if (!reply) {
      if (
        lower.includes('contact') ||
        lower.includes('email') ||
        lower.includes('hire') ||
        lower.includes('reach') ||
        lower.includes('telegram')
      ) {
        reply = `You can reach me directly at ${email} or via Telegram @Arstatalis.`
      } else if (
        lower.includes('stack') ||
        lower.includes('tech') ||
        lower.includes('tool') ||
        lower.includes('language')
      ) {
        reply = `My core toolkit comprises Node.js, Express, NestJS, Java, PostgreSQL, Redis, React, Next.js, Docker, and Gemini AI.`
      } else if (
        lower.includes('project') ||
        lower.includes('work') ||
        lower.includes('case')
      ) {
        reply =
          responses['tell me about your projects'] ||
          `Check out VideoTrust AI, Backend Engineer Hub, Church Management ERP, AI-Native Prompt Architect, and Channel Vigil Bot in the Selected Work section.`
      } else if (
        lower.includes('ai') ||
        lower.includes('llm') ||
        lower.includes('rag') ||
        lower.includes('gemini')
      ) {
        reply =
          responses['why ai?'] ||
          `I build applied AI tools combining deterministic backend systems with Gemini API and ChromaDB RAG pipelines.`
      } else if (lower.includes('who') || lower.includes('about')) {
        reply = `I'm ${name} — a software engineer building backend systems, applied AI tools, and full-stack applications.`
      } else {
        const pool = Object.values(responses)
        reply = pool[trimmed.length % pool.length]
      }
    }

    setHistory((prev) => [...prev, { role: 'assistant', text: reply }])
    setIsThinking(false)
  }

  return (
    <>
      <button
        type="button"
        className={`ai-fab ${isOpen ? 'is-open' : ''}`}
        onClick={onToggle}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={isOpen}
      >
        <Icon name={isOpen ? 'close' : 'spark'} size={15} />
        <span>{isOpen ? 'Close' : 'Ask AI'}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="ai-drawer"
            role="dialog"
            aria-label={`${name} AI assistant`}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ai-drawer-head">
              <div className="ai-drawer-title">
                <span className="status-dot" aria-hidden="true" />
                <span>{name} · AI</span>
              </div>

              <div className="ai-drawer-actions">
                {history.length > 0 && (
                  <button
                    type="button"
                    className="ai-clear-link"
                    onClick={() => setHistory([])}
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  className="ai-close-icon"
                  onClick={onClose}
                  aria-label="Close assistant"
                >
                  <Icon name="close" size={14} />
                </button>
              </div>
            </div>

            <div className="ai-drawer-log" role="log" aria-live="polite">
              {history.length === 0 && !isThinking ? (
                <div className="ai-drawer-empty">
                  <Icon name="spark" size={16} />
                  <p>
                    Ask about Yared&apos;s backend architecture, AI projects, tech stack, or role availability.
                  </p>
                </div>
              ) : (
                history.map((turn, idx) => (
                  <div key={idx} className={`ai-msg ai-msg--${turn.role}`}>
                    <span className="ai-msg-role">
                      {turn.role === 'user' ? 'You' : 'Yared AI'}
                    </span>
                    <p>{turn.text}</p>
                  </div>
                ))
              )}

              {isThinking && (
                <div className="ai-msg ai-msg--assistant">
                  <span className="ai-msg-role">Yared AI</span>
                  <p className="ai-thinking">Thinking...</p>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="ai-drawer-chips">
              {SUGGESTIONS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleAsk(prompt)}
                  disabled={isThinking}
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              className="ai-drawer-form"
              onSubmit={(e) => {
                e.preventDefault()
                handleAsk(input)
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Ask a question"
              />
              <button
                type="submit"
                className="ai-send-btn"
                disabled={isThinking || !input.trim()}
                aria-label="Send message"
              >
                <Icon name="send" size={14} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
