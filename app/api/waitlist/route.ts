import { NextResponse } from 'next/server'

interface WaitlistEntry {
  id: string
  email: string
  platform: 'iOS' | 'Android' | 'Web' | 'All'
  interests: string[]
  timestamp: string
  ticketNumber: number
}

const MAX_WAITLIST = 1000
const waitlistBuffer: WaitlistEntry[] = []

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, platform = 'All', interests = [] } = body

    if (!email || !String(email).includes('@')) {
      return NextResponse.json(
        { error: 'Valid email required for priority access ticket.' },
        { status: 400 }
      )
    }

    const cleanEmail = String(email).trim().toLowerCase().slice(0, 120)

    // Check if already registered
    const existing = waitlistBuffer.find((w) => w.email === cleanEmail)
    if (existing) {
      return NextResponse.json({
        success: true,
        alreadyRegistered: true,
        ticketNumber: existing.ticketNumber,
        message: `You are already registered! Your Early Access Ticket is #${existing.ticketNumber}.`,
      })
    }

    const ticketNumber = waitlistBuffer.length + 1
    const entry: WaitlistEntry = {
      id: `WAIT-${Date.now().toString(36).toUpperCase()}-${ticketNumber}`,
      email: cleanEmail,
      platform,
      interests,
      timestamp: new Date().toISOString(),
      ticketNumber,
    }

    if (waitlistBuffer.length >= MAX_WAITLIST) {
      waitlistBuffer.shift()
    }
    waitlistBuffer.push(entry)

    return NextResponse.json({
      success: true,
      ticketNumber,
      ticketId: entry.id,
      appName: 'iBzA Universe OS',
      version: 'v0.9.4 Alpha',
      releaseTarget: 'Q4 2026',
      message: `Access granted! You are #${ticketNumber} in line for the @iBzA Universe OS Private Alpha.`,
    })
  } catch (err: unknown) {
    console.error('Waitlist API Error:', err)
    return NextResponse.json(
      { error: 'Failed to process waitlist ticket.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ACTIVE',
    app: 'iBzA Universe OS',
    totalWaitlistUsers: waitlistBuffer.length,
    maxWaitlistCapacity: MAX_WAITLIST,
    targetRelease: 'Q4 2026',
  })
}
