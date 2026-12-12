import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import fs from 'fs/promises'
import path from 'path'
import { getAcademicSession } from '@/lib/academic-session.server'
import { formatAcademicSession } from '@/lib/session-utils'

const SETTINGS_PATH = path.join(process.cwd(), 'src', 'data', 'site-settings.json')

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  return cookieStore.get('dps_admin_session')?.value === 'authenticated'
}

export async function GET() {
  const session = await getAcademicSession()
  return NextResponse.json(session)
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const startYear = Number(body?.startYear)
    const endYear = Number(body?.endYear)
    const currentYear = new Date().getFullYear()

    if (
      !Number.isInteger(startYear) ||
      !Number.isInteger(endYear) ||
      startYear < currentYear - 1 ||
      startYear > currentYear + 5 ||
      endYear <= startYear ||
      endYear > currentYear + 6
    ) {
      return NextResponse.json(
        { error: 'Invalid session years. End session must be after start session.' },
        { status: 400 }
      )
    }

    const sessionLabel = formatAcademicSession(startYear, endYear)
    const payload = {
      startYear,
      endYear,
      sessionLabel,
    }

    await fs.mkdir(path.dirname(SETTINGS_PATH), { recursive: true })
    await fs.writeFile(SETTINGS_PATH, JSON.stringify(payload, null, 2))

    return NextResponse.json(payload)
  } catch (error) {
    console.error('Failed to update site settings:', error)
    return NextResponse.json(
      { error: 'Failed to update academic session' },
      { status: 500 }
    )
  }
}
