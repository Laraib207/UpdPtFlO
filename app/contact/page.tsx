'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [currentTime, setCurrentTime] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    service: 'Full-Stack Web App',
    budget: '₹25k – ₹60k ($350 – $800)',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle')
  const [ticketId, setTicketId] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const istTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
      setCurrentTime(istTime)
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText(brand.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const copyPhone = () => {
    navigator.clipboard.writeText(brand.phoneFormatted)
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Security Honeypot check for bots
    if (honeypot.trim().length > 0) {
      console.warn('Bot submission intercepted.')
      return
    }

    setStatus('sending')

    // Sanitize user input strings
    const cleanName = formData.name.replace(/<[^>]*>?/gm, '').trim().slice(0, 100)
    const cleanEmail = formData.email.replace(/<[^>]*>?/gm, '').trim().slice(0, 100)
    const cleanPhone = formData.whatsapp.replace(/<[^>]*>?/gm, '').trim().slice(0, 30)
    const cleanMessage = formData.message.replace(/<[^>]*>?/gm, '').trim().slice(0, 1500)

    const newTicket = `IBZA-SEC-${Math.floor(100000 + Math.random() * 900000)}`
    setTicketId(newTicket)

    // Send email via API
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          contact: cleanPhone || cleanEmail,
          email: cleanEmail,
          serviceType: formData.service,
          budget: formData.budget,
          message: cleanMessage,
        }),
      })
    } catch (err) {
      console.warn('API submission failed, continuing to WhatsApp:', err)
    }

    // Construct encrypted/encoded WhatsApp URL with prefilled form details
    const textMessage = `*NEW VERIFIED INQUIRY [${newTicket}]*\n\n*Name:* ${cleanName}\n*Email:* ${cleanEmail}\n*Phone/WA:* ${cleanPhone}\n*Service:* ${formData.service}\n*Budget:* ${formData.budget}\n*Scope:* ${cleanMessage}`
    const waUrl = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(textMessage)}`

    setTimeout(() => {
      setStatus('success')
      // Open secure WhatsApp transmission
      window.open(waUrl, '_blank', 'noopener,noreferrer')
    }, 800)
  }

  return (
    <IbzaSubPage
      code="SECTOR: DIRECT-COMM // ENCRYPTED LINK"
      kicker="DIRECT OPERATOR TRANSMISSION HUB"
      title="Initiate Direct"
      highlight="Communication."
      status="CHANNELS OPEN // IMMEDIATE RESPONSE SLA (<2h)"
    >
      {/* Top 3 Direct Contact Cards */}
      <div className="grid gap-6 md:grid-cols-3 mb-12">
        {/* WhatsApp Direct */}
        <div className="ibza-panel rounded-3xl p-6 border-2 border-emerald-500/50 bg-emerald-500/5 transition hover:border-emerald-400">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">⚡</span>
            <span className="ibza-mono text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              FASTER RESPONSE (&lt;15m)
            </span>
          </div>
          <h3 className="ibza-display text-xl sm:text-2xl text-white font-bold">WhatsApp Direct</h3>
          <p className="text-xs text-slate-300 mt-2 mb-4 leading-relaxed">
            Connect directly with founder Laraib Siddiqui on WhatsApp for immediate technical scoping and quote generation.
          </p>
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              'Hi Laraib! I am visiting @iBzA and want to initiate a conversation about my project.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full block rounded-2xl bg-emerald-500 py-3 text-center ibza-mono text-xs font-black uppercase tracking-wider text-black transition hover:scale-105 shadow-md"
          >
            Chat: {brand.phoneFormatted} ↗
          </a>
        </div>

        {/* Email Direct */}
        <div className="ibza-panel rounded-3xl p-6 border-2 border-[var(--ibza-amber)]/50 bg-[var(--ibza-amber)]/5 transition hover:border-[var(--ibza-amber)]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">✉️</span>
            <span className="ibza-mono text-[10px] font-bold text-[var(--ibza-amber)] bg-[var(--ibza-amber)]/10 px-2 py-0.5 rounded-full">
              OFFICIAL INQUIRIES
            </span>
          </div>
          <h3 className="ibza-display text-xl sm:text-2xl text-white font-bold">Direct Email</h3>
          <p className="text-xs text-slate-300 mt-2 mb-4 leading-relaxed">
            Send your detailed RFP, specifications, NDA documents, or business proposals directly to my inbox.
          </p>
          <div className="flex gap-2">
            <a
              href={`mailto:${brand.email}?subject=${encodeURIComponent('Project Inquiry via @iBzA Universe')}`}
              className="flex-1 rounded-2xl bg-[var(--ibza-amber)] py-3 text-center ibza-mono text-xs font-black uppercase tracking-wider text-black transition hover:scale-105"
            >
              Send Email
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-2xl border border-slate-700 bg-white/5 px-3 py-3 ibza-mono text-xs text-white hover:bg-white/10"
              title="Copy Email"
            >
              {copiedEmail ? '✓ Copied' : '📋 Copy'}
            </button>
          </div>
        </div>

        {/* Social & GitHub Hub */}
        <div className="ibza-panel rounded-3xl p-6 border border-[var(--ibza-line)] bg-black/60 transition hover:border-slate-500">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">🌐</span>
            <span className="ibza-mono text-[10px] font-bold text-[var(--ibza-teal)] bg-[var(--ibza-teal)]/10 px-2 py-0.5 rounded-full">
              VERIFIED PROFILES
            </span>
          </div>
          <h3 className="ibza-display text-xl sm:text-2xl text-white font-bold">GitHub & Socials</h3>
          <p className="text-xs text-slate-300 mt-2 mb-4 leading-relaxed">
            Review open-source code repositories, stars, and verified professional network connections.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={brand.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[var(--ibza-line)] bg-black/60 py-2.5 text-center ibza-mono text-[11px] font-bold text-white hover:border-white transition"
            >
              GitHub ↗
            </a>
            <a
              href={brand.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[var(--ibza-line)] bg-black/60 py-2.5 text-center ibza-mono text-[11px] font-bold text-white hover:border-white transition"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Transmission Form & Operator Status */}
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] items-start">
        {/* Form Container */}
        <div className="rounded-3xl border border-[var(--ibza-line-strong)] bg-[#0d1017] p-8 sm:p-10 shadow-2xl">
          <div className="border-b border-[var(--ibza-line)] pb-6 mb-6">
            <span className="ibza-tag text-[var(--ibza-amber)]">// BRIEF TRANSMISSION CONSOLE</span>
            <h2 className="ibza-display text-2xl sm:text-4xl text-white mt-1">
              Transmit Project <span className="ibza-glow-amber">Parameters</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">
              Fill out your project brief below. You will receive an instant confirmation ticket and can immediately connect with me on WhatsApp.
            </p>
          </div>

          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border-2 border-emerald-500/50 bg-emerald-500/10 p-8 text-center"
            >
              <span className="text-4xl">🚀</span>
              <h3 className="ibza-display text-2xl text-white font-bold mt-2">
                TRANSMISSION RECEIVED
              </h3>
              <p className="ibza-mono text-xs text-emerald-400 font-bold mt-1">
                TICKET ID: {ticketId}
              </p>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Thank you, <strong>{formData.name}</strong>! Your project brief has been logged. WhatsApp has been initialized so we can begin discussing right away.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 rounded-full bg-[var(--ibza-amber)] px-8 py-3 ibza-mono text-xs font-bold text-black"
              >
                Send Another Brief
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Security Honeypot */}
              <input
                type="text"
                name="user_token_trap"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden pointer-events-none"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="ibza-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5 font-bold">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    placeholder="e.g. Rahul Sharma / Alex Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-3 text-xs text-white placeholder:text-slate-500 focus:border-[var(--ibza-amber)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="ibza-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5 font-bold">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={100}
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-3 text-xs text-white placeholder:text-slate-500 focus:border-[var(--ibza-amber)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="ibza-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5 font-bold">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    type="text"
                    maxLength={30}
                    placeholder="+91 62057 71930"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-3 text-xs text-white placeholder:text-slate-500 focus:border-[var(--ibza-amber)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="ibza-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5 font-bold">
                    Target Discipline *
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-3 text-xs text-white focus:border-[var(--ibza-amber)] focus:outline-none"
                  >
                    <option value="Full-Stack Web App">Full-Stack Next.js Web App</option>
                    <option value="FinTech & Trading Engine">FinTech & Trading Quant Engine</option>
                    <option value="Brand Identity & Marketing">Brand Identity & Marketing Funnel</option>
                    <option value="3D WebGL / Interactive Experience">3D WebGL / Interactive Experience</option>
                    <option value="Ecosystem / Enterprise Custom">Ecosystem / Enterprise Custom</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="ibza-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5 font-bold">
                  Estimated Investment Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-3 text-xs text-white focus:border-[var(--ibza-amber)] focus:outline-none"
                >
                  <option value="₹25k – ₹60k ($350 – $800)">₹25k – ₹60k ($350 – $800) · MVP Sprint</option>
                  <option value="₹60k – ₹1.2L ($800 – $1,500)">₹60k – ₹1.2L ($800 – $1,500) · Growth SaaS</option>
                  <option value="₹1.2L – ₹2.5L ($1,500 – $3,000)">₹1.2L – ₹2.5L ($1,500 – $3,000) · FinTech / Quant</option>
                  <option value="₹2.5L+ ($3,000+)">₹2.5L+ ($3,000+) · Enterprise / Multi-Product</option>
                </select>
              </div>

              <div>
                <label className="ibza-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5 font-bold">
                  Project Vision & Scope Details *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about what you want to build, key features, target timeline, or reference links..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-3 text-xs text-white placeholder:text-slate-500 focus:border-[var(--ibza-amber)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-2xl bg-[var(--ibza-amber)] py-4 text-center ibza-mono text-xs font-black uppercase tracking-[0.2em] text-black transition hover:scale-105 shadow-xl"
              >
                {status === 'sending' ? 'Encrypting & Transmitting...' : '⚡ Transmit Brief & Connect on WhatsApp →'}
              </button>
            </form>
          )}
        </div>

        {/* Right: Operator Live Telemetry & Location Card */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-[var(--ibza-line)] bg-black/80 p-6 space-y-4">
            <span className="ibza-tag text-[var(--ibza-teal)]">// OPERATOR STATUS</span>
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <div>
                <h4 className="ibza-mono text-sm font-bold text-white">Laraib Siddiqui</h4>
                <p className="ibza-mono text-[10px] text-slate-400">Operator @iBzA</p>
              </div>
            </div>

            <div className="space-y-2.5 ibza-mono text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">BASE LOCATION:</span>
                <span className="text-white font-bold">{brand.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">ORIGIN:</span>
                <span className="text-white font-bold">{brand.origin}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">LOCAL TIME (IST):</span>
                <span className="text-[var(--ibza-amber)] font-bold">{currentTime || '12:00 PM'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">AVAILABILITY:</span>
                <span className="text-emerald-400 font-bold">ACCEPTING NEW SPRINTS</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--ibza-line)] bg-black/60 p-6 text-center">
            <span className="text-3xl block mb-2">⚡</span>
            <h4 className="ibza-display text-lg text-white font-bold">Guaranteed Response SLA</h4>
            <p className="text-xs text-slate-300 mt-2">
              Every incoming project brief or WhatsApp message receives a personal technical response within 2 hours during active working windows.
            </p>
          </div>
        </div>
      </div>
    </IbzaSubPage>
  )
}
