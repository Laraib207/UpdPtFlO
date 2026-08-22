'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('App runtime error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#090a0f] text-white px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-red-500 mb-4">An anomaly occurred</h1>
      <p className="text-slate-400 max-w-md mb-8">
        Something went wrong while rendering this sector of the iBzA Universe.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-3 rounded-full bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-full border border-slate-700 text-slate-300 font-semibold hover:bg-slate-800 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}
