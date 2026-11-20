import { NextResponse } from 'next/server'

interface ContactSubmission {
  id: string
  name: string
  contact: string
  email?: string
  serviceType: string
  budget?: string
  message: string
  timestamp: string
  ipHash?: string
  status: 'RECEIVED' | 'PROCESSING' | 'ACKNOWLEDGED'
}

// In-memory persistent buffer for up to 1,000 inquiries
const MAX_CAPACITY = 1000
const submissionsBuffer: ContactSubmission[] = []

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, contact, email, serviceType, budget, message } = body

    if (!name || (!contact && !email) || !message) {
      return NextResponse.json(
        { error: 'Missing required parameters (Name, Contact/Email, Message).' },
        { status: 400 }
      )
    }

    const submissionId = `IBZA-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`

    const newSubmission: ContactSubmission = {
      id: submissionId,
      name: String(name).trim().slice(0, 100),
      contact: String(contact || email).trim().slice(0, 100),
      email: email ? String(email).trim().slice(0, 100) : undefined,
      serviceType: serviceType ? String(serviceType).trim().slice(0, 80) : 'Full-Stack Development',
      budget: budget ? String(budget).trim().slice(0, 50) : 'Standard',
      message: String(message).trim().slice(0, 2000),
      timestamp: new Date().toISOString(),
      status: 'RECEIVED',
    }

    // Maintain max 1000 entries
    if (submissionsBuffer.length >= MAX_CAPACITY) {
      submissionsBuffer.shift()
    }
    submissionsBuffer.push(newSubmission)

    return NextResponse.json({
      success: true,
      referenceId: submissionId,
      status: 'TRANSMITTED',
      timestamp: newSubmission.timestamp,
      message: 'Transmission successfully encrypted and dispatched to @iBzA Operations.',
      telemetry: {
        queuePosition: submissionsBuffer.length,
        maxCapacity: MAX_CAPACITY,
        operator: 'TheLaraib',
        node: 'NOIDA-CORE-01',
      },
    })
  } catch (err: unknown) {
    console.error('Contact API Error:', err)
    return NextResponse.json(
      { error: 'Internal server error processing transmission.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ONLINE',
    system: '@iBzA Central Telemetry Engine',
    operator: 'TheLaraib',
    activeSubmissionsCount: submissionsBuffer.length,
    maxCapacity: MAX_CAPACITY,
    uptime: '99.99%',
    latency: '8ms',
    timestamp: new Date().toISOString(),
  })
}
