'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

// ─── DATA ────────────────────────────────────────────────────────────────────

const EDUCATION = [
  {
    code: 'EDU-01',
    degree: 'BCA',
    institution: 'Magadh University',
    years: '2019–2022',
    project: 'V-Mart (Online Shopping Mall App)',
    link: 'https://www.magadhonline.in',
  },
  {
    code: 'EDU-02',
    degree: 'MCA',
    institution: 'Magadh University',
    years: '2022–2024',
    project: 'ATS — Asset Tracking System',
    link: 'https://www.magadhonline.in',
  },
]

const EXPERIENCE = [
  {
    code: 'EXP-01',
    org: 'GenNext IT',
    role: 'Full-Stack Internship',
    duration: '6+ months',
    note: 'Deeply impactful experience. Learned real-world engineering discipline from senior Atul — whose mindset and approach to problem-solving changed how I think.',
    link: 'https://mas.to/@atulyaraajj',
    linkLabel: 'Inspired by: @atulyaraajj',
    logo: '/images/codescreen.jpg',
  },
  {
    code: 'EXP-02',
    org: 'Veer Bharat',
    role: 'Full-Stack Developer',
    duration: 'Full Ownership',
    note: 'Took complete ownership of the full website — from architecture to deployment, without any external support.',
    link: 'https://www.veer-bharat.com',
    linkLabel: 'Live: www.veer-bharat.com',
    logo: '/images/veer-bharat-logo.png',
  },
]

const CERTS = [
  {
    code: 'CERT-01',
    title: 'Full-Stack Web Development',
    issuer: 'GITS (Global IT Solutions)',
    link: 'https://gits.org.in',
    note: 'Complete full-stack course — the foundation of my professional skillset.',
  },
  {
    code: 'CERT-02',
    title: 'BCA Degree',
    issuer: 'Magadh University',
    link: 'https://www.magadhonline.in',
    note: '',
  },
  {
    code: 'CERT-03',
    title: 'MCA Degree',
    issuer: 'Magadh University',
    link: 'https://www.magadhonline.in',
    note: '',
  },
]

const BOOKS = [
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    note: 'A masterpiece on the two systems that drive thinking and decision-making.',
    rating: 5,
  },
  {
    title: 'Influence: The Psychology of Persuasion',
    author: 'Robert Cialdini',
    note: 'The foundational principles of why people say yes.',
    rating: 4,
  },
  {
    title: 'The Man Who Mistook His Wife for a Hat',
    author: 'Oliver Sacks',
    note: 'Fascinating clinical tales exploring brain and cognition.',
    rating: 3,
  },
  {
    title: 'Python Crash Course',
    author: 'Eric Matthes',
    note: 'The best starter book for programming. Theory + real-world projects.',
    rating: 5,
  },
  {
    title: 'Automate the Boring Stuff with Python',
    author: 'Al Sweigart',
    note: 'Practical coding that simplifies daily work and tasks.',
    rating: 4,
  },
  {
    title: 'Learning Python',
    author: 'Mark Lutz',
    note: "Deep-dive into Python's core mechanics.",
    rating: 4,
  },
]

const PERSONAL_ZONES = [
  {
    icon: '🧠',
    label: 'Mindset',
    text: 'Build first, perfect later. Ownership over everything. If it\'s broken, I fix it — no excuses.',
  },
  {
    icon: '👥',
    label: 'Friend Zone',
    text: 'Small circle, deep connections. Quality > quantity. The right people push you forward.',
  },
  {
    icon: '🎯',
    label: 'Comfort Zone',
    text: 'My comfort zone is discomfort — constantly taking on things I haven\'t done before.',
  },
  {
    icon: '🎭',
    label: 'Entertainment',
    text: 'Code, music, concepts, long rides, chai — and building things that didn\'t exist yesterday.',
  },
]

const HARD_SKILLS = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'JavaScript',
  'Tailwind CSS', 'MongoDB', 'REST APIs', 'SEO', 'Brand Design', 'Digital Marketing',
]
const SOFT_SKILLS = [
  'Great Thinker', 'Quick Learner', 'Problem Solver', 'Full Ownership', 'Creative', 'Communication',
]

// ALL 15 AUTHENTIC OPERATOR PHOTOS WITH CATEGORIES & DETAIL
const GALLERY = [
  { id: 'LB-01', src: '/images/lb1.jpeg', caption: 'The Operator', category: 'PORTRAIT', date: '2026', note: 'Primary identity capture — Founder @iBzA' },
  { id: 'LB-02', src: '/images/lb2.jpeg', caption: 'Field Missions', category: 'MISSIONS', date: '2025', note: 'Exploring urban architecture and location scouting' },
  { id: 'LB-03', src: '/images/lb3.jpeg', caption: 'The Journey', category: 'ORIGIN', date: '2024', note: 'From small-town beginnings to high-scale execution' },
  { id: 'LB-04', src: '/images/lb4.jpeg', caption: 'Brotherhood & Connections', category: 'MISSIONS', date: '2025', note: 'Curating a focused circle of high-conviction allies' },
  { id: 'LB-05', src: '/images/lb5.jpeg', caption: 'Deep Focus Sprint', category: 'STUDIO', date: '2026', note: 'Long-running algorithmic systems engineering session' },
  { id: 'LB-06', src: '/images/lb6.jpeg', caption: 'Building Mode', category: 'STUDIO', date: '2026', note: 'Shipping full-stack web applications and brand ecosystems' },
  { id: 'LB-07', src: '/images/lb7.jpeg', caption: 'Vision & Strategy', category: 'PORTRAIT', date: '2025', note: 'Defining @iBzA: Ideas Beyond Zero Average' },
  { id: 'LB-08', src: '/images/lb8.jpeg', caption: 'Drive & Discipline', category: 'MISSIONS', date: '2025', note: 'Relentless consistency across design, code, and execution' },
  { id: 'LB-09', src: '/images/lb9.jpeg', caption: 'Aurangabad Roots', category: 'ORIGIN', date: '2023', note: 'Where the curiosity for digital architecture first took flight' },
  { id: 'LB-10', src: '/images/lb10.jpeg', caption: 'Noida Cyber Lab', category: 'STUDIO', date: '2026', note: 'Operating from NCR technology corridor in Uttar Pradesh' },
  { id: 'LB-11', src: '/images/lb11.jpeg', caption: 'Late Night Architecture', category: 'STUDIO', date: '2025', note: 'Pushing code to edge nodes during peak flow state' },
  { id: 'LB-12', src: '/images/lb12.jpeg', caption: 'Systems Operator', category: 'PORTRAIT', date: '2026', note: 'Managing full-stack pipelines and multi-product releases' },
  { id: 'LB-13', src: '/images/lb13.jpeg', caption: 'Creative Direction', category: 'MISSIONS', date: '2025', note: 'Bridging technical rigor with cinematic visual style' },
  { id: 'LB-14', src: '/images/lb14.jpeg', caption: 'The Vanguard', category: 'ORIGIN', date: '2024', note: 'Pushing past comfort zones and learning non-stop' },
  { id: 'LB-15', src: '/images/LaRaiBB.png', caption: 'Mastermind Protocol', category: 'PORTRAIT', date: '2026', note: 'Architecting the future of independent technology ventures' },
]

// ─── HELPER ──────────────────────────────────────────────────────────────────

function Stars({ n }: { n: number }) {
  return (
    <span className="text-[var(--ibza-amber)] text-sm tracking-wider">
      {'★'.repeat(n)}
      <span className="opacity-25">{'★'.repeat(5 - n)}</span>
    </span>
  )
}

function SectionHeader({ tag, title, highlight }: { tag: string; title: string; highlight: string }) {
  return (
    <div className="mb-8">
      <span className="ibza-tag text-[12px]">{tag}</span>
      <h2 className="ibza-display mt-3 text-4xl text-[var(--ibza-text)] sm:text-5xl">
        {title} <span className="ibza-glow-amber">{highlight}</span>
      </h2>
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.5 },
  }),
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function DossierPage() {
  const [galleryFilter, setGalleryFilter] = useState<'ALL' | 'PORTRAIT' | 'STUDIO' | 'MISSIONS' | 'ORIGIN'>('ALL')
  const [activePhoto, setActivePhoto] = useState<(typeof GALLERY)[0] | null>(null)

  const filteredGallery = galleryFilter === 'ALL'
    ? GALLERY
    : GALLERY.filter((g) => g.category === galleryFilter)

  return (
    <IbzaSubPage
      code="IBZA-2026"
      kicker="CASE FILE: KH-LARAIB · OPERATOR BACKGROUND"
      title='The @iBzA'
      highlight="Dossier"
      status="CLASSIFIED → DECRYPTED"
    >
      <div className="ibza-dossier space-y-0">

      {/* ── A. IDENTITY CARD ─────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="ibza-panel ibza-frame rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          {/* Dual photo / hologram setup */}
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            {/* Primary Portrait */}
            <div className="relative h-56 w-44 overflow-hidden rounded-2xl border border-[var(--ibza-line-strong)] sm:h-64 sm:w-52 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <Image
                src="/images/lb1.jpeg"
                alt="TheLaraib — Laraib Siddiqui"
                fill
                sizes="(max-width: 640px) 176px, 208px"
                className="object-cover object-top transition-all duration-500 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="ibza-rec absolute -right-2 -top-2 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px]">
                <span className="ibza-ping"><span /><span /></span>
                LIVE
              </div>
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-amber)]">OP-LARAIB</span>
                <span className="ibza-mono text-[9px] text-white/70">100% VERIFIED</span>
              </div>
            </div>

            {/* Founder Hologram Card */}
            <div className="relative hidden h-64 w-44 overflow-hidden rounded-2xl border border-[var(--ibza-line)] bg-white/[0.02] sm:block">
              <Image
                src="/images/LaRaiBB.png"
                alt="Laraib Siddiqui Cutout"
                fill
                sizes="176px"
                className="object-cover object-top p-1 transition-all duration-500 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2 text-center">
                <p className="ibza-mono text-[10px] uppercase tracking-widest text-[var(--ibza-teal)]">@iBzA MASTERMIND</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="ibza-tag">SUBJECT IDENTITY</p>
                <span className="ibza-chip text-[10px]">AUTH_ID: LRB-207</span>
                <span className="ibza-mono text-[10px] text-[var(--ibza-amber)]">ORIGIN: BIHAR // NOIDA</span>
              </div>
              <h2 className="ibza-display mt-2 text-4xl text-[var(--ibza-text)] sm:text-5xl">
                TheLaraib
              </h2>
              <p className="ibza-mono mt-1 text-sm text-[var(--ibza-text-dim)]">Laraib Siddiqui — Innovator & Systems Architect</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Full-Stack Developer', 'FinTech Engineer', 'Brand Strategist', 'Quick Learner', 'Systems Builder'].map((r) => (
                <span key={r} className="ibza-chip text-[11px]">{r}</span>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--ibza-line)] pt-4">
              <div className="flex items-center gap-2">
                <span className="ibza-tag w-24 shrink-0">LOCATION</span>
                <span className="ibza-mono text-sm text-[var(--ibza-text)]">Noida, Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="ibza-tag w-24 shrink-0">ORIGIN</span>
                <span className="ibza-mono text-sm text-[var(--ibza-text)]">Aurangabad, Bihar</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="ibza-tag w-24 shrink-0">STATUS</span>
                <span className="ibza-mono inline-flex items-center gap-2 rounded-full border border-[var(--ibza-teal)] bg-[rgba(26,165,137,0.1)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ibza-teal)]">
                  <span className="ibza-ping"><span /><span /></span>
                  OPEN TO WORK // CONTRACT & FULL-TIME
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[var(--ibza-line)] pt-4 sm:grid-cols-4">
              {[
                { label: 'STATUS', value: 'ACTIVE // READY' },
                { label: 'BASE', value: 'NOIDA, UP' },
                { label: 'EXPERIENCE', value: '3+ YEARS' },
                { label: 'SHIPPED', value: '15+ MISSIONS' },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-[var(--ibza-line)] p-2.5 text-center">
                  <p className="ibza-mono text-[9px] uppercase tracking-widest text-[var(--ibza-text-faint)]">{m.label}</p>
                  <p className="ibza-mono mt-1 text-xs font-bold text-white">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── B. ORIGIN STATEMENT ──────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-10"
      >
        <span className="ibza-tag">ORIGIN STATEMENT</span>
        <div className="ibza-panel-strong ibza-frame mt-4 rounded-3xl p-8">
          <span className="ibza-mono text-[10px] tracking-[0.3em] text-[var(--ibza-amber)]">// TRANSMISSION DECRYPTED</span>
          <p className="mt-4 text-lg leading-9 text-[var(--ibza-text)] sm:text-xl sm:leading-10">
            From a small town in <span className="ibza-mono text-[var(--ibza-amber)]">Aurangabad, Bihar</span> — to building full-stack systems,
            brands, and products in <span className="ibza-mono text-[var(--ibza-amber)]">Noida</span>. No shortcuts, just obsession, ownership,
            and the drive to build things that actually work.
          </p>
        </div>
      </motion.section>

      {/* ── C. EDUCATION LOG ─────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14"
      >
        <SectionHeader tag="ACADEMIC ARCHIVE" title="Education" highlight="Log" />
        <div className="space-y-4">
          {EDUCATION.map((e, i) => (
            <motion.div
              key={e.code}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="ibza-panel ibza-frame rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="ibza-chip text-[11px]">{e.code}</span>
                <span className="ibza-mono text-sm font-bold text-[var(--ibza-amber)]">{e.degree}</span>
                <span className="ibza-tag">·</span>
                <span className="ibza-mono text-sm text-[var(--ibza-text)]">{e.institution}</span>
                <span className="ibza-tag ml-auto">{e.years}</span>
              </div>
              <div className="mt-4 border-t border-[var(--ibza-line)] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="ibza-tag">PROJECT</span>
                  <span className="ibza-mono text-xs text-[var(--ibza-text-dim)]">{e.project}</span>
                </div>
                <a
                  href={e.link}
                  target="_blank"
                  rel="noreferrer"
                  className="ibza-mono mt-2 inline-block text-[11px] text-[var(--ibza-teal)] underline underline-offset-4 transition hover:text-[var(--ibza-amber)]"
                >
                  {e.link} ↗
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── D. FIELD OPERATIONS ──────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14"
      >
        <SectionHeader tag="FIELD OPERATIONS" title="Experience" highlight="Record" />
        <div className="space-y-5">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.code}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="ibza-panel ibza-frame rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="ibza-chip text-[11px]">{exp.code}</span>
                <span className="ibza-mono text-sm font-bold text-[var(--ibza-text)]">{exp.org}</span>
                <span className="ibza-tag">·</span>
                <span className="ibza-mono text-sm text-[var(--ibza-amber)]">{exp.role}</span>
                <span className="ml-auto rounded-full border border-[var(--ibza-line-strong)] px-3 py-0.5 ibza-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ibza-text-faint)]">
                  {exp.duration}
                </span>
              </div>
              <p className="mt-4 text-base leading-8 text-[var(--ibza-text)]">{exp.note}</p>
              <a
                href={exp.link}
                target="_blank"
                rel="noreferrer"
                className="ibza-mono mt-3 inline-block text-[11px] text-[var(--ibza-teal)] underline underline-offset-4 transition hover:text-[var(--ibza-amber)]"
              >
                {exp.linkLabel} ↗
              </a>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── E. CERTIFICATION ARCHIVE ─────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14"
      >
        <SectionHeader tag="CREDENTIALS" title="Certification" highlight="Archive" />
        <div className="ibza-panel rounded-3xl overflow-hidden">
          {/* Table header */}
          <div className="hidden grid-cols-[80px_1fr_1fr_auto] gap-4 border-b border-[var(--ibza-line)] px-6 py-3 sm:grid">
            {['CODE', 'TITLE', 'ISSUER', 'VERIFY'].map((h) => (
              <span key={h} className="ibza-tag">{h}</span>
            ))}
          </div>
          {CERTS.map((c, i) => (
            <motion.div
              key={c.code}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="grid grid-cols-1 gap-2 border-b border-[var(--ibza-line)] px-6 py-4 last:border-0 hover:bg-[var(--ibza-hover)] transition sm:grid-cols-[80px_1fr_1fr_auto] sm:items-center sm:gap-4"
            >
              <span className="ibza-mono text-[11px] text-[var(--ibza-amber)]">{c.code}</span>
              <div>
                <span className="ibza-mono text-base text-[var(--ibza-text)]">{c.title}</span>
                {c.note && <p className="ibza-mono mt-1 text-xs text-[var(--ibza-text-faint)]">{c.note}</p>}
              </div>
              <span className="ibza-mono text-sm text-[var(--ibza-text-dim)]">{c.issuer}</span>
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                className="ibza-mono text-[11px] text-[var(--ibza-teal)] underline underline-offset-4 transition hover:text-[var(--ibza-amber)] whitespace-nowrap"
              >
                View ↗
              </a>
            </motion.div>
          ))}
        </div>
        <p className="ibza-mono mt-4 rounded-2xl border border-dashed border-[var(--ibza-line-strong)] px-5 py-3 text-[11px] text-[var(--ibza-text-faint)]">
          ◆ Physical certificate images will be attached. Section auto-updates when images are added to{' '}
          <span className="text-[var(--ibza-amber)]">/public/images/certs/</span>
        </p>
      </motion.section>

      {/* ── F. MINDSET LIBRARY ───────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14"
      >
        <SectionHeader tag="MINDSET LIBRARY" title="Books That Built" highlight="The Operator" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BOOKS.map((b, i) => (
            <motion.div
              key={b.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="ibza-panel ibza-frame rounded-2xl p-5 flex flex-col gap-3"
            >
              <div>
                <p className="ibza-mono text-sm font-bold text-[var(--ibza-text)] leading-snug">{b.title}</p>
                <p className="ibza-mono mt-1 text-[11px] text-[var(--ibza-text-faint)]">— {b.author}</p>
              </div>
              <p className="flex-1 text-sm leading-7 text-[var(--ibza-text)]">{b.note}</p>
              <Stars n={b.rating} />
            </motion.div>
          ))}
        </div>

        {/* Spiritual anchor */}
        <div className="ibza-panel-strong ibza-frame mt-6 rounded-2xl p-6 flex items-center gap-4">
          <span className="text-2xl">☯</span>
          <div>
            <p className="ibza-tag">SPIRITUAL ANCHOR</p>
            <p className="ibza-mono mt-1 text-sm text-[var(--ibza-text-dim)]">
              I follow <span className="text-[var(--ibza-amber)]">Osho's philosophy</span> — awareness, presence, and fearless thinking.
            </p>
          </div>
        </div>
      </motion.section>

      {/* ── G. PERSONAL ZONES ────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14"
      >
        <SectionHeader tag="OPERATOR PROFILE" title="Personal" highlight="Zones" />
        <div className="grid gap-4 sm:grid-cols-2">
          {PERSONAL_ZONES.map((z, i) => (
            <motion.div
              key={z.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="ibza-panel ibza-frame rounded-2xl p-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{z.icon}</span>
                <span className="ibza-mono text-sm font-bold text-[var(--ibza-amber)] uppercase tracking-[0.16em]">
                  {z.label}
                </span>
              </div>
              <p className="mt-3 text-base leading-7 text-[var(--ibza-text)]">{z.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── H. SKILLS INVENTORY ──────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14"
      >
        <SectionHeader tag="SKILLS INVENTORY" title="Operator" highlight="Toolkit" />
        <div className="ibza-panel ibza-frame rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <p className="ibza-tag mb-3">HARD SKILLS</p>
            <div className="flex flex-wrap gap-2">
              {HARD_SKILLS.map((s) => (
                <span
                  key={s}
                  className="ibza-mono rounded-full border border-[var(--ibza-amber)] bg-[var(--ibza-amber-soft)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ibza-amber)] transition hover:bg-[rgba(246,181,60,0.22)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="border-t border-[var(--ibza-line)] pt-6">
            <p className="ibza-tag mb-3">SOFT SKILLS</p>
            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((s) => (
                <span
                  key={s}
                  className="ibza-mono rounded-full border border-[rgba(26,165,137,0.5)] bg-[rgba(26,165,137,0.1)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ibza-teal)] transition hover:bg-[rgba(26,165,137,0.18)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── I. PHOTO GALLERY ─────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <SectionHeader tag="VISUAL LOG · 15 CAPTURES" title="Life Through" highlight="The Lens" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(['ALL', 'PORTRAIT', 'STUDIO', 'MISSIONS', 'ORIGIN'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryFilter(cat)}
                className={`ibza-mono rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition ${
                  galleryFilter === cat
                    ? 'bg-[var(--ibza-amber)] text-black shadow-[0_0_16px_rgba(246,181,60,0.3)]'
                    : 'border border-[var(--ibza-line)] bg-white/[0.02] text-[var(--ibza-text-dim)] hover:border-[var(--ibza-line-strong)] hover:text-white'
                }`}
              >
                {cat} {cat === 'ALL' ? `(${GALLERY.length})` : `(${GALLERY.filter((g) => g.category === cat).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Operator Photo Strip — lb2, lb3, lb4, lb5 */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { src: '/images/lb2.jpeg', label: 'Field Missions', id: 'LB-02' },
            { src: '/images/lb3.jpeg', label: 'The Journey', id: 'LB-03' },
            { src: '/images/lb4.jpeg', label: 'Brotherhood', id: 'LB-04' },
            { src: '/images/lb5.jpeg', label: 'Deep Focus', id: 'LB-05' },
          ].map((feat, i) => (
            <motion.div
              key={feat.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              onClick={() => setActivePhoto(GALLERY.find((g) => g.id === feat.id) || null)}
              className="group relative h-32 cursor-pointer overflow-hidden rounded-2xl border border-[var(--ibza-line-strong)] sm:h-40 transition hover:border-[var(--ibza-amber)]"
            >
              <Image
                src={feat.src}
                alt={feat.label}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2">
                <span className="ibza-mono rounded bg-black/70 px-1.5 py-0.5 text-[8px] font-bold text-[var(--ibza-amber)] backdrop-blur-sm">
                  {feat.id}
                </span>
              </div>
              <div className="absolute bottom-2 right-2">
                <span className="ibza-mono text-[10px] font-bold text-white drop-shadow-lg">{feat.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {filteredGallery.map((img, i) => (
            <motion.div
              key={img.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              onClick={() => setActivePhoto(img)}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border border-[var(--ibza-line)] transition hover:border-[var(--ibza-amber)]"
            >
              <Image
                src={img.src}
                alt={img.caption}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-all duration-500 group-hover:scale-110"
              />
              {/* Badges */}
              <div className="absolute left-2 top-2 z-10 flex items-center gap-1">
                <span className="ibza-mono rounded bg-black/70 px-1.5 py-0.5 text-[8px] font-bold text-[var(--ibza-amber)] backdrop-blur-sm">
                  {img.id}
                </span>
              </div>
              <div className="absolute right-2 top-2 z-10">
                <span className="ibza-mono rounded bg-black/70 px-1.5 py-0.5 text-[8px] text-[var(--ibza-teal)] backdrop-blur-sm">
                  {img.category}
                </span>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-full p-2.5 transition-transform duration-300 group-hover:translate-y-0 text-center">
                <p className="ibza-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ibza-amber)]">
                  {img.caption}
                </p>
                <p className="ibza-mono text-[8px] text-white/70 mt-0.5">[ Click to Zoom ]</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="ibza-scanlines fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="ibza-panel-strong ibza-frame relative w-full max-w-2xl overflow-hidden rounded-3xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--ibza-line)] px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="ibza-tag ibza-glow-amber">{activePhoto.id} · {activePhoto.category}</span>
                  <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">LOGGED: {activePhoto.date}</span>
                </div>
                <button
                  onClick={() => setActivePhoto(null)}
                  className="ibza-mono text-xs uppercase tracking-widest text-[var(--ibza-text-dim)] hover:text-white"
                >
                  CLOSE [ESC] ✕
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black sm:aspect-[16/10]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="border-t border-[var(--ibza-line)] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="ibza-mono text-xl font-bold text-white">{activePhoto.caption}</h3>
                  <span className="ibza-mono text-xs text-[var(--ibza-amber)]">OPERATOR ARCHIVE</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-[var(--ibza-text-dim)]">{activePhoto.note}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── J. CTA ───────────────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-16"
      >
        <div className="ibza-panel-strong ibza-frame rounded-3xl p-10 text-center">
          <span className="ibza-tag">END OF DOSSIER</span>
          <h3 className="ibza-display mt-4 text-3xl text-[var(--ibza-text)] sm:text-4xl">
            Impressed with the <span className="ibza-glow-amber">dossier?</span>
          </h3>
          <p className="ibza-mono mt-3 text-sm text-[var(--ibza-text-dim)]">
            The operator is available for new missions.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                'Hi Laraib! I reviewed your Dossier on @iBzA and would like to connect.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-4 ibza-mono text-[11px] font-black uppercase tracking-[0.22em] text-black transition hover:scale-105"
            >
              ⚡ Chat on WhatsApp ({brand.phoneFormatted})
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-8 py-4 ibza-mono text-[11px] font-black uppercase tracking-[0.22em] text-black transition hover:scale-105 hover:shadow-[0_0_32px_rgba(246,181,60,0.4)]"
            >
              Initiate Transmission →
            </Link>
          </div>
        </div>
      </motion.section>

      </div>
    </IbzaSubPage>
  )
}
