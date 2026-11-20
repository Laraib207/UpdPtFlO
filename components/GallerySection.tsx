
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

interface GalleryItem {
  id: string
  src: string
  title: string
  category: 'PROJECTS' | 'LIFE & FIELD' | 'TECH LAB'
  tag: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'GAL-01', src: '/images/project-1.jpg', title: 'Veer Bharat Portal', category: 'PROJECTS', tag: 'Web Architecture' },
  { id: 'GAL-02', src: '/images/project-2.jpg', title: 'Mystic Moments UI', category: 'PROJECTS', tag: 'Motion Design' },
  { id: 'GAL-03', src: '/images/project-3.jpg', title: 'SeedSoul Commerce', category: 'PROJECTS', tag: 'Product Catalog' },
  { id: 'GAL-04', src: '/images/project-4.jpg', title: 'MS Cycle Showcase', category: 'PROJECTS', tag: 'E-Commerce' },
  { id: 'GAL-05', src: '/images/project-5.jpg', title: 'SKV Modern Grid', category: 'PROJECTS', tag: 'Client System' },
  { id: 'GAL-06', src: '/images/project-6.jpg', title: 'Prime World Global', category: 'PROJECTS', tag: 'Enterprise Web' },
  { id: 'GAL-07', src: '/images/codescreen.jpg', title: 'Algorithmic Dual-Screen Desk', category: 'TECH LAB', tag: 'HFT & Next.js' },
  { id: 'GAL-08', src: '/images/workspace.jpg', title: 'Hardware & Engineering Suite', category: 'TECH LAB', tag: 'Noida Workstation' },
  { id: 'GAL-09', src: '/images/coffeecoding.jpg', title: 'Late Night Production Sprint', category: 'TECH LAB', tag: 'Sprint Flow' },
  { id: 'GAL-10', src: '/images/aifuture.jpg', title: 'Neural Matrix & Quant Indicator', category: 'TECH LAB', tag: 'AI & Data Flow' },
  { id: 'GAL-11', src: '/images/lb1.jpeg', title: 'Laraib Siddiqui — The Operator', category: 'LIFE & FIELD', tag: 'Founder @iBzA' },
  { id: 'GAL-12', src: '/images/lb6.jpeg', title: 'Systems Building Session', category: 'LIFE & FIELD', tag: 'Engineering Focus' },
  { id: 'GAL-13', src: '/images/lb8.jpeg', title: 'Drive & Consistency', category: 'LIFE & FIELD', tag: 'Mindset & Vision' },
  { id: 'GAL-14', src: '/images/lb10.jpeg', title: 'Noida Cyber Corridor', category: 'LIFE & FIELD', tag: 'Field Missions' },
  { id: 'GAL-15', src: '/images/LaRaiBB.png', title: 'Mastermind Strategy', category: 'LIFE & FIELD', tag: 'Executive Flow' },
]

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<'ALL' | 'PROJECTS' | 'TECH LAB' | 'LIFE & FIELD'>('ALL')
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null)

  const filtered = activeTab === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab)

  return (
    <section id="gallery" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="ibza-tag inline-flex items-center gap-2">
              <span className="ibza-ping"><span /><span /></span> VISUAL TELEMETRY · ALL CAPTURES
            </span>
            <h2 className="ibza-display mt-3 text-4xl text-white sm:text-6xl">
              Visual <span className="ibza-glow-amber">Ecosystem</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(['ALL', 'PROJECTS', 'TECH LAB', 'LIFE & FIELD'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`ibza-mono rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === tab
                    ? 'bg-[var(--ibza-amber)] text-black shadow-[0_0_18px_rgba(246,181,60,0.3)]'
                    : 'border border-[var(--ibza-line)] bg-white/[0.02] text-[var(--ibza-text-dim)] hover:border-[var(--ibza-line-strong)] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              onClick={() => setActiveImage(item)}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border border-[var(--ibza-line)] bg-black/60 transition-all duration-300 hover:border-[var(--ibza-amber)] hover:shadow-[0_0_24px_rgba(246,181,60,0.2)]"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />

              <div className="absolute left-2.5 top-2.5 flex items-center gap-1 z-10">
                <span className="ibza-mono rounded bg-black/80 px-2 py-0.5 text-[8px] font-bold text-[var(--ibza-amber)] backdrop-blur-sm">
                  {item.id}
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="absolute bottom-0 left-0 right-0 p-3 text-center transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                <p className="ibza-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ibza-amber)]">
                  {item.title}
                </p>
                <p className="ibza-mono text-[8px] text-[var(--ibza-text-dim)] mt-0.5">
                  {item.tag}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              onClick={() => setActiveImage(null)}
            />

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              className="ibza-panel-strong ibza-frame relative w-full max-w-3xl overflow-hidden rounded-3xl z-10"
            >
              <div className="flex items-center justify-between border-b border-[var(--ibza-line)] px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="ibza-chip text-xs">{activeImage.id}</span>
                  <span className="ibza-mono text-xs text-[var(--ibza-teal)]">{activeImage.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-300 hover:text-white ibza-mono text-xs"
                >
                  CLOSE [ESC] ✕
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={activeImage.src}
                  alt={activeImage.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="border-t border-[var(--ibza-line)] p-6 flex items-center justify-between">
                <div>
                  <h3 className="ibza-display text-xl sm:text-2xl text-white">{activeImage.title}</h3>
                  <p className="ibza-mono text-xs text-[var(--ibza-text-dim)] mt-1">{activeImage.tag}</p>
                </div>
                <span className="ibza-tag ibza-glow-amber">100% AUTHENTIC ASSET</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
