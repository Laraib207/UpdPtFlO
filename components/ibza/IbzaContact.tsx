'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { brand } from '../../data/ibza'

export default function IbzaContact() {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [serviceType, setServiceType] = useState('Full-Stack Next.js Platform')
  const [budget, setBudget] = useState('₹50k – ₹1.5L (Growth)')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<{
    referenceId: string
    timestamp: string
    message: string
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const composed = `Project Brief from ${name || 'a visitor'}:\nCategory: ${serviceType}\nBudget Range: ${budget}\nReach me at: ${contact}\n\n${message}`

  const mailHref = `mailto:${brand.email}?subject=${encodeURIComponent(
    `New Project Enquiry [${serviceType}] — ${name || 'iBzA Lead'}`
  )}&body=${encodeURIComponent(composed)}`

  const waHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(composed)}`

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          contact,
          serviceType,
          budget,
          message,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to transmit brief.')
      }

      setSubmissionResult({
        referenceId: data.referenceId,
        timestamp: data.timestamp,
        message: data.message,
      })
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Transmission anomaly detected. Please use Direct WhatsApp fallback.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="ibza-panel-strong ibza-frame relative overflow-hidden rounded-[2.5rem] p-8 sm:p-12"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--ibza-amber)] opacity-10 blur-[120px]" />

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            {/* LEFT — pitch & operator details */}
            <div>
              <span className="ibza-tag inline-flex items-center gap-2">
                <span className="ibza-rec" /> SECURE LINE · BACKEND ACTIVE
              </span>

              <h2 className="ibza-display mt-6 text-4xl text-white sm:text-5xl">
                What if we <span className="ibza-glow-amber">built</span> something iconic?
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[var(--ibza-text-dim)]">
                Whether you need a high-frequency FinTech engine, a high-converting Next.js web application, or an entire brand universe — submit your brief below.
              </p>

              <div className="mt-8 space-y-3 ibza-mono text-[12px]">
                <a href={`mailto:${brand.email}`} className="flex items-center gap-3 text-[var(--ibza-text-dim)] transition hover:text-white">
                  <span className="ibza-glow-amber">✉</span> {brand.email}
                </a>
                <a href={brand.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[var(--ibza-text-dim)] transition hover:text-white">
                  <span className="ibza-glow-amber">◆</span> GitHub / @Laraib207
                </a>
                <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[var(--ibza-teal)] transition hover:text-white">
                  <span className="text-[var(--ibza-teal)]">⚡</span> Direct WhatsApp: +{brand.whatsapp}
                </a>
                <p className="flex items-center gap-3 text-[var(--ibza-text-dim)]">
                  <span className="ibza-glow-amber">⌖</span> {brand.location} → Worldwide Execution
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-4 ibza-mono text-[11px] text-[var(--ibza-text-dim)]">
                <p className="font-bold text-white mb-1">⚡ GUARANTEED RESPONSE SLA</p>
                <p>Operator response within &lt; 4 hours for priority project transmissions.</p>
              </div>
            </div>

            {/* RIGHT — backend form */}
            <div className="ibza-panel rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between mb-5">
                <p className="ibza-tag">// TRANSMISSION FORM</p>
                <span className="ibza-mono text-[9px] text-[var(--ibza-teal)]">ENCRYPTION: ACTIVE</span>
              </div>

              {submissionResult ? (
                <div className="rounded-2xl border border-[var(--ibza-teal)] bg-black/80 p-6 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ibza-teal)]/20 text-[var(--ibza-teal)] text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="ibza-mono text-lg font-bold text-white">Transmission Recorded!</h3>
                  <p className="mt-1 ibza-mono text-xs text-[var(--ibza-amber)]">
                    REF ID: {submissionResult.referenceId}
                  </p>
                  <p className="mt-3 text-xs text-[var(--ibza-text-dim)] leading-5">
                    {submissionResult.message}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[var(--ibza-teal)] py-3 ibza-mono text-[11px] font-bold uppercase tracking-wider text-black transition hover:scale-105"
                    >
                      Notify on WhatsApp Now →
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmissionResult(null)}
                      className="rounded-full border border-[var(--ibza-line)] py-2.5 ibza-mono text-[10px] text-[var(--ibza-text-dim)] hover:text-white"
                    >
                      Send Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="ibza-tag normal-case text-xs">Your Name</label>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="e.g. Rahul Sharma"
                        className="ibza-mono mt-1.5 w-full rounded-xl border border-[var(--ibza-line)] bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition focus:border-[var(--ibza-amber)]"
                      />
                    </div>

                    <div>
                      <label className="ibza-tag normal-case text-xs">Email or WhatsApp</label>
                      <input
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        required
                        placeholder="e.g. user@domain.com / +91..."
                        className="ibza-mono mt-1.5 w-full rounded-xl border border-[var(--ibza-line)] bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition focus:border-[var(--ibza-amber)]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="ibza-tag normal-case text-xs">Category</label>
                      <select
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="ibza-mono mt-1.5 w-full rounded-xl border border-[var(--ibza-line)] bg-black/80 px-3.5 py-2.5 text-xs text-white outline-none transition focus:border-[var(--ibza-amber)]"
                      >
                        <option value="Full-Stack Next.js Platform">Full-Stack Next.js Platform</option>
                        <option value="FinTech & Trading Architecture">FinTech & Trading Architecture</option>
                        <option value="Brand Identity & Design System">Brand Identity & Design System</option>
                        <option value="AI Assistant & RAG Integration">AI Assistant & RAG Integration</option>
                        <option value="Mobile App (iOS/Android)">Mobile App (iOS/Android)</option>
                        <option value="Complete Ecosystem License">Complete Ecosystem License</option>
                      </select>
                    </div>

                    <div>
                      <label className="ibza-tag normal-case text-xs">Budget Range</label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="ibza-mono mt-1.5 w-full rounded-xl border border-[var(--ibza-line)] bg-black/80 px-3.5 py-2.5 text-xs text-white outline-none transition focus:border-[var(--ibza-amber)]"
                      >
                        <option value="₹25k – ₹50k (Starter MVP)">₹25k – ₹50k (Starter MVP)</option>
                        <option value="₹50k – ₹1.5L (Growth Platform)">₹50k – ₹1.5L (Growth Platform)</option>
                        <option value="₹1.5L – ₹3.5L (FinTech / AI Suite)">₹1.5L – ₹3.5L (FinTech / AI Suite)</option>
                        <option value="₹3.5L+ (Enterprise Universe)">₹3.5L+ (Enterprise Universe)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="ibza-tag normal-case text-xs">Project Specifications / Goals</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={3}
                      placeholder="Describe what you want to build, target audience, timeline..."
                      className="ibza-mono mt-1.5 w-full resize-none rounded-xl border border-[var(--ibza-line)] bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition focus:border-[var(--ibza-amber)]"
                    />
                  </div>

                  {error && <p className="text-xs text-red-400 font-mono">{error}</p>}

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 rounded-full bg-[var(--ibza-amber)] py-3.5 text-center ibza-mono text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:scale-[1.02] disabled:opacity-50"
                    >
                      {loading ? 'Transmitting to Server...' : 'Submit Project Brief →'}
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-full border border-[var(--ibza-line-strong)] py-3.5 text-center ibza-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/5"
                    >
                      Fast WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
