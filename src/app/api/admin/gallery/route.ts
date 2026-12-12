import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

const getGalleryPath = () => path.join(process.cwd(), 'src', 'data', 'gallery.json')

interface GalleryItem {
    id: string
    createdAt?: string
    [key: string]: unknown
}

// GET - Fetch gallery items (public), newest first
export async function GET() {
    try {
        const filePath = getGalleryPath()
        const content = await fs.readFile(filePath, 'utf-8')
        const items: GalleryItem[] = JSON.parse(content)

        // Ensure items with createdAt are ordered newest first while preserving order of legacy items
        const withDate = items
            .filter((item) => Boolean(item.createdAt))
            .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime())
        const withoutDate = items.filter((item) => !item.createdAt)

        return NextResponse.json([...withDate, ...withoutDate])
    } catch {
        return NextResponse.json([])
    }
}
