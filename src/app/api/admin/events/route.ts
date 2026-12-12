import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import fs from 'fs/promises'
import path from 'path'
import cloudinary, { extractPublicIdFromUrl } from '@/lib/cloudinary'

const MAX_EVENTS = 20

const getEventsPath = () => path.join(process.cwd(), 'src', 'data', 'events.json')

interface EventItem {
  id: string | number
  title: string
  category: string
  date: string
  time?: string
  location?: string
  description: string
  image: string
  featured?: boolean
}

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  return cookieStore.get('dps_admin_session')?.value === 'authenticated'
}

async function readEvents(): Promise<EventItem[]> {
  try {
    const content = await fs.readFile(getEventsPath(), 'utf-8')
    const parsed = JSON.parse(content)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

async function writeEvents(events: EventItem[]) {
  await fs.writeFile(getEventsPath(), JSON.stringify(events, null, 4), 'utf-8')
}

// GET - Fetch events (public)
export async function GET() {
  const events = await readEvents()
  return NextResponse.json(events)
}

// POST - Create a new event (admin only)
export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const title = String(body?.title ?? '').trim()
    const category = String(body?.category ?? 'Events').trim()
    const date = String(body?.date ?? '').trim()
    const description = String(body?.description ?? '').trim()
    const image = String(body?.image ?? '/School-app/dps_logo.png').trim() || '/School-app/dps_logo.png'
    const time = body?.time ? String(body.time).trim() : undefined
    const location = body?.location ? String(body.location).trim() : undefined
    const featured = Boolean(body?.featured)

    if (!title || !date || !description) {
      return NextResponse.json(
        { error: 'Title, date, and description are required' },
        { status: 400 }
      )
    }

    const events = await readEvents()
    if (events.length >= MAX_EVENTS) {
      return NextResponse.json(
        { error: `Maximum limit of ${MAX_EVENTS} events reached. Please delete an existing event before adding a new one.` },
        { status: 400 }
      )
    }

    const newEvent: EventItem = {
      id: Date.now(),
      title,
      category: ['Events', 'Achievements', 'Announcements'].includes(category) ? category : 'Events',
      date,
      ...(time ? { time } : {}),
      ...(location ? { location } : {}),
      description,
      image,
      featured,
    }

    events.unshift(newEvent)
    await writeEvents(events)

    return NextResponse.json({ success: true, item: newEvent })
  } catch (error) {
    console.error('Create event error:', error)
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
  }
}

// PUT - Update an existing event (admin only)
export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const id = body?.id
    if (id === undefined || id === null) {
      return NextResponse.json({ error: 'Event ID is required' }, { status: 400 })
    }

    const title = String(body?.title ?? '').trim()
    const category = String(body?.category ?? 'Events').trim()
    const date = String(body?.date ?? '').trim()
    const description = String(body?.description ?? '').trim()
    const image = String(body?.image ?? '/School-app/dps_logo.png').trim() || '/School-app/dps_logo.png'
    const time = body?.time ? String(body.time).trim() : undefined
    const location = body?.location ? String(body.location).trim() : undefined
    const featured = Boolean(body?.featured)

    if (!title || !date || !description) {
      return NextResponse.json(
        { error: 'Title, date, and description are required' },
        { status: 400 }
      )
    }

    const events = await readEvents()
    const index = events.findIndex((e) => String(e.id) === String(id))
    if (index === -1) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }

    const updated: EventItem = {
      id: events[index].id,
      title,
      category: ['Events', 'Achievements', 'Announcements'].includes(category) ? category : 'Events',
      date,
      ...(time ? { time } : {}),
      ...(location ? { location } : {}),
      description,
      image,
      featured,
    }

    events[index] = updated
    await writeEvents(events)

    return NextResponse.json({ success: true, item: updated })
  } catch (error) {
    console.error('Update event error:', error)
    return NextResponse.json({ error: 'Failed to update event' }, { status: 500 })
  }
}

// DELETE - Remove an event (admin only)
export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const id = body?.id
    if (id === undefined || id === null) {
      return NextResponse.json({ error: 'Event ID is required' }, { status: 400 })
    }

    const events = await readEvents()
    const target = events.find((e) => String(e.id) === String(id))
    if (!target) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }

    const filtered = events.filter((e) => String(e.id) !== String(id))
    await writeEvents(filtered)

    // Delete image from Cloudinary if it's a Cloudinary URL and not used by another event
    if (
      target.image &&
      target.image.includes('cloudinary') &&
      !filtered.some((e) => e.image === target.image)
    ) {
      const publicId = extractPublicIdFromUrl(target.image)
      if (publicId) {
        try {
          await cloudinary.uploader.destroy(publicId, {
            resource_type: 'image',
            invalidate: true,
          })
        } catch (err) {
          console.warn('Failed to delete event image from Cloudinary:', err)
        }
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete event error:', error)
    return NextResponse.json({ error: 'Failed to delete event' }, { status: 500 })
  }
}
