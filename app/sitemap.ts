import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const base = 'https://thelaraib.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFreq?: 'monthly' | 'weekly' }[] = [
    { path: '', priority: 1, changeFreq: 'weekly' },
    { path: '/ibza-story', priority: 0.8 },
    { path: '/ibza-cycle', priority: 0.7 },
    { path: '/ibza-drink', priority: 0.7 },
    { path: '/ibza-studio', priority: 0.8 },
    { path: '/ibza-flying-buds', priority: 0.7 },
    { path: '/about', priority: 0.8 },
    { path: '/work', priority: 0.8 },
    { path: '/contact', priority: 0.8 },
    { path: '/dossier', priority: 0.6 },
    { path: '/feature-planet', priority: 0.6 },
    { path: '/futureplanes', priority: 0.6 },
    { path: '/services', priority: 0.8 },
    { path: '/pricing', priority: 0.7 },
    { path: '/trading', priority: 0.8 },
    { path: '/ecosystem', priority: 0.8 },
    { path: '/studio', priority: 0.7 },
    { path: '/archive', priority: 0.8 },
    { path: '/app-os', priority: 0.6 },
  ]
  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: new Date(),
    changeFrequency: (r.changeFreq || 'monthly') as 'monthly' | 'weekly',
    priority: r.priority,
  }))
}
