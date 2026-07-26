'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'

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
  },
  {
    code: 'EXP-02',
    org: 'Veer Bharat',
    role: 'Full-Stack Developer',
    duration: 'Full Ownership',
    note: 'Took complete ownership of the full website — from architecture to deployment, without any external support.',
    link: 'https://www.veer-bharat.com',
    linkLabel: 'Live: www.veer-bharat.com',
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

const GALLERY = [
  { src: '/images/lb1.jpeg', caption: 'The Operator' },
  { src: '/images/lb2.jpeg', caption: 'Field Missions' },
  { src: '/images/lb3.jpeg', caption: 'The Journey' },
  { src: '/images/lb4.jpeg', caption: 'Connections' },
  { src: '/images/lb5.jpeg', caption: 'Deep Focus' },
  { src: '/images/lb6.jpeg', caption: 'Building Mode' },
  { src: '/images/lb7.jpeg', caption: 'Vision' },
  { src: '/images/lb8.jpeg.jpeg', caption: 'Drive' },
  { src: '/images/lb9.jpeg', caption: 'Origin' },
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
    transition: { delay: i * 0.08, duration: 0.55 },
  }),
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function DossierPage() {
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
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
          {/* Photo */}
          <div className="relative shrink-0">
            <div className="relative h-52 w-44 overflow-hidden rounded-2xl border border-[var(--ibza-line-strong)] sm:h-60 sm:w-48">
              <Image
                src="/images/lb1.jpeg"
                alt="TheLaraib — Laraib Siddiqui"
                fill
                sizes="(max-width: 640px) 176px, 192px"
                className="object-cover object-top grayscale transition-all duration-500 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            {/* REC badge */}
            <div className="ibza-rec absolute -right-2 -top-2 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px]">
              <span className="ibza-ping"><span /><span /></span>
              LIVE
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 space-y-4">
            <div>
              <p className="ibza-tag">SUBJECT IDENTITY</p>
              <h2 className="ibza-display mt-2 text-4xl text-[var(--ibza-text)] sm:text-5xl">
                TheLaraib
              </h2>
              <p className="ibza-mono mt-1 text-sm text-[var(--ibza-text-dim)]">Laraib Siddiqui</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Full-Stack Developer', 'Brand Strategist', 'Quick Learner'].map((r) => (
                <span key={r} className="ibza-chip text-[11px]">{r}</span>
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="ibza-tag w-24 shrink-0">LOCATION</span>
                <span className="ibza-mono text-sm text-[var(--ibza-text)]">Noida, India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="ibza-tag w-24 shrink-0">ORIGIN</span>
                <span className="ibza-mono text-sm text-[var(--ibza-text)]">Aurangabad, Bihar</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="ibza-tag w-24 shrink-0">STATUS</span>
                <span className="ibza-mono inline-flex items-center gap-2 rounded-full border border-[var(--ibza-teal)] bg-[rgba(26,165,137,0.1)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ibza-teal)]">
                  <span className="ibza-ping"><span /><span /></span>
                  OPEN TO WORK
                </span>
              </div>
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
        <SectionHeader tag="VISUAL LOG" title="Life Through" highlight="The Lens" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {GALLERY.map((img, i) => (
            <motion.div
              key={img.src}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-[var(--ibza-line)]"
            >
              <Image
                src={img.src}
                alt={img.caption}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-all duration-500 grayscale group-hover:grayscale-0 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-full p-3 transition-transform duration-300 group-hover:translate-y-0">
                <p className="ibza-mono text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ibza-amber)]">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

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
          <a
            href="/#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-8 py-4 ibza-mono text-[11px] font-black uppercase tracking-[0.22em] text-black transition hover:scale-105 hover:shadow-[0_0_32px_rgba(246,181,60,0.4)]"
          >
            Let's build something together →
          </a>
        </div>
      </motion.section>

      </div>
    </IbzaSubPage>
  )
}
