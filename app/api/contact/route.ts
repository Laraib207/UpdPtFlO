import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import type { Transporter } from 'nodemailer'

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

// ── Email transporter (lazy init) ─────────────────────────────────────────────
let transporter: Transporter | null = null

function getTransporter(): Transporter | null {
  const emailUser = process.env.EMAIL_USER
  const emailPass = process.env.EMAIL_APP_PASSWORD

  if (!emailUser || !emailPass || emailPass === 'your_gmail_app_password_here') {
    return null
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    })
  }

  return transporter
}

async function sendContactEmail(submission: ContactSubmission): Promise<boolean> {
  const tp = getTransporter()
  if (!tp) {
    console.warn('[contact] Email not configured — set EMAIL_USER and EMAIL_APP_PASSWORD in .env.local')
    return false
  }

  const recipient = process.env.CONTACT_EMAIL || process.env.EMAIL_USER || 'laraibsiddiqui10ki@gmail.com'

  const htmlBody = `
    <div style="font-family: 'Courier New', monospace; max-width: 600px; margin: 0 auto; background: #0a0c14; border: 1px solid #f6b53c40; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #f6b53c, #e6a02e); padding: 20px 30px;">
        <h1 style="margin: 0; color: #0a0c14; font-size: 22px; letter-spacing: -0.5px;">
          ⚡ NEW PROJECT BRIEF — @iBzA Universe
        </h1>
        <p style="margin: 6px 0 0; color: #0a0c14aa; font-size: 13px;">
          Ref: ${submission.id} · ${submission.timestamp}
        </p>
      </div>

      <div style="padding: 28px 30px; color: #e2e8f0; font-size: 14px; line-height: 1.7;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; width: 120px; vertical-align: top;">NAME</td>
            <td style="padding: 8px 0; color: #f1f5f9; font-weight: bold;">${submission.name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; vertical-align: top;">CONTACT</td>
            <td style="padding: 8px 0; color: #f1f5f9;">${submission.contact}</td>
          </tr>
          ${submission.email ? `
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; vertical-align: top;">EMAIL</td>
            <td style="padding: 8px 0; color: #f1f5f9;">${submission.email}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; vertical-align: top;">CATEGORY</td>
            <td style="padding: 8px 0; color: #f6b53c; font-weight: bold;">${submission.serviceType}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; vertical-align: top;">BUDGET</td>
            <td style="padding: 8px 0; color: #f1f5f9;">${submission.budget || 'Not specified'}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 16px; background: #12141d; border: 1px solid #1e293b; border-radius: 12px;">
          <p style="margin: 0 0 8px; color: #f6b53c; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase;">PROJECT MESSAGE</p>
          <p style="margin: 0; color: #cbd5e1; white-space: pre-wrap;">${submission.message}</p>
        </div>

        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #1e293b; font-size: 12px; color: #64748b;">
          <p>This inquiry was submitted via the @iBzA Universe contact form at thelaraib.com</p>
          <p>Reply directly to the client using their contact details above.</p>
        </div>
      </div>
    </div>
  `

  const textBody = `
NEW PROJECT BRIEF — @iBzA Universe
Ref: ${submission.id}
Timestamp: ${submission.timestamp}

NAME:     ${submission.name}
CONTACT:  ${submission.contact}
EMAIL:    ${submission.email || 'N/A'}
CATEGORY: ${submission.serviceType}
BUDGET:   ${submission.budget || 'Not specified'}

MESSAGE:
${submission.message}

---
Submitted via thelaraib.com contact form.
  `.trim()

  try {
    await tp.sendMail({
      from: `"@iBzA Contact Form <${process.env.EMAIL_USER}>"`,
      to: recipient,
      subject: `⚡ New Project Brief [${submission.serviceType}] — ${submission.name} (Ref: ${submission.id})`,
      text: textBody,
      html: htmlBody,
      replyTo: submission.email || submission.contact,
    })
    return true
  } catch (err) {
    console.error('[contact] Email send failed:', err)
    return false
  }
}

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

    // Send email notification to operator
    const emailSent = await sendContactEmail(newSubmission)

    return NextResponse.json({
      success: true,
      referenceId: submissionId,
      status: 'TRANSMITTED',
      timestamp: newSubmission.timestamp,
      message: emailSent
        ? 'Transmission successfully encrypted and dispatched to @iBzA Operations. The operator has been notified via email.'
        : 'Transmission received and logged. The operator will review your brief shortly.',
      emailDelivered: emailSent,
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
