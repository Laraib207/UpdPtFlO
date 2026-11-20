'use client'

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#090a0f] text-white px-4 text-center">
      <h1 className="text-6xl font-bold tracking-tight text-amber-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-slate-400 max-w-md mb-8">
        The realm or coordinates you are looking for in the iBzA Universe do not exist or have been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors"
      >
        Return to Core
      </Link>
    </div>
  )
}
