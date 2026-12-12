import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import cloudinary, { CLOUDINARY_FOLDERS, FILE_SIZE_LIMITS, ALLOWED_FILE_TYPES, extractPublicIdFromUrl } from '@/lib/cloudinary';
import fs from 'fs/promises';
import path from 'path';

const MAX_IMAGES = 100;
const MAX_VIDEOS = 20;

const getGalleryPath = () => path.join(process.cwd(), 'src', 'data', 'gallery.json');

// Helper to verify admin authentication (supports session cookie or Basic Auth)
async function verifyAuth(request: NextRequest): Promise<boolean> {
    const cookieStore = await cookies();
    if (cookieStore.get('dps_admin_session')?.value === 'authenticated') {
        return true;
    }

    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Basic ')) {
        return false;
    }

    const base64Credentials = authHeader.split(' ')[1];
    const credentials = Buffer.from(base64Credentials, 'base64').toString('utf-8');
    const [username, password] = credentials.split(':');

    return username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD;
}

// POST - Upload new media to Cloudinary or update existing item
export async function POST(request: NextRequest) {
    try {
        if (!await verifyAuth(request)) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const formData = await request.formData();
        const file = formData.get('file') as File | null;
        const type = formData.get('type') as 'image' | 'video';
        const title = formData.get('title') as string;
        const title2 = formData.get('title2') as string | null;
        const description = formData.get('description') as string | null;
        const youtube = formData.get('youtube') as string | null;
        const facebook = formData.get('facebook') as string | null;
        const instagram = formData.get('instagram') as string | null;
        const existingUrl = formData.get('existingUrl') as string | null;
        const existingId = formData.get('existingId') as string | null;

        if (!type || !title) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (!existingId && !file) {
            return NextResponse.json({ error: 'Please select a file to upload' }, { status: 400 });
        }

        // Read current gallery.json
        const galleryPath = getGalleryPath();
        let galleryData: GalleryItem[] = [];
        try {
            const content = await fs.readFile(galleryPath, 'utf-8');
            galleryData = JSON.parse(content);
        } catch {
            galleryData = [];
        }

        // Enforce storage limits for new uploads
        if (!existingId) {
            const imageCount = galleryData.filter(item => item.type === 'image').length;
            const videoCount = galleryData.filter(item => item.type === 'video').length;

            if (type === 'image' && imageCount >= MAX_IMAGES) {
                return NextResponse.json(
                    { error: `Maximum limit of ${MAX_IMAGES} images reached. Please delete an existing image to free space before uploading.` },
                    { status: 400 }
                );
            }

            if (type === 'video' && videoCount >= MAX_VIDEOS) {
                return NextResponse.json(
                    { error: `Maximum limit of ${MAX_VIDEOS} videos reached. Please delete an existing video to free space before uploading.` },
                    { status: 400 }
                );
            }
        }

        let cloudinaryUrl = existingUrl || '';

        if (file) {
            if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
                return NextResponse.json(
                    { error: 'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env.local.' },
                    { status: 500 }
                );
            }
            const allowedTypes = type === 'image' ? ALLOWED_FILE_TYPES.IMAGE : ALLOWED_FILE_TYPES.VIDEO;
            if (!allowedTypes.includes(file.type)) {
                return NextResponse.json({ error: `Invalid file type. Allowed: ${allowedTypes.join(', ')}` }, { status: 400 });
            }

            const sizeLimit = type === 'image' ? FILE_SIZE_LIMITS.IMAGE : FILE_SIZE_LIMITS.VIDEO;
            if (file.size > sizeLimit) {
                const limitMB = sizeLimit / (1024 * 1024);
                return NextResponse.json({ error: `File too large. Maximum size: ${limitMB}MB` }, { status: 400 });
            }

            const folder = type === 'image' ? CLOUDINARY_FOLDERS.GALLERY_IMAGES : CLOUDINARY_FOLDERS.GALLERY_VIDEOS;
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);

            const uploadPromise = new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: folder,
                        resource_type: type === 'video' ? 'video' : 'image',
                        public_id: `${folder}_${Date.now()}`,
                        overwrite: true,
                    },
                    (error, result) => {
                        if (result) {
                            resolve({ secure_url: result.secure_url, public_id: result.public_id });
                        } else {
                            reject(error);
                        }
                    }
                );
                uploadStream.end(buffer);
            });

            const deleteOldPromise = (existingUrl && existingUrl.includes('cloudinary'))
                ? (() => {
                    const publicId = extractPublicIdFromUrl(existingUrl);
                    return publicId
                        ? cloudinary.uploader.destroy(publicId, {
                            resource_type: type === 'video' ? 'video' : 'image',
                            invalidate: true,
                        }).catch((err) => {
                            console.warn('Failed to delete old asset:', err);
                        })
                        : Promise.resolve();
                })()
                : Promise.resolve();

            const [uploadResult] = await Promise.all([uploadPromise, deleteOldPromise]);
            cloudinaryUrl = uploadResult.secure_url;
        }

        const existingIndex = existingId ? galleryData.findIndex(item => item.id === existingId) : -1;
        const existingItem = existingIndex !== -1 ? galleryData[existingIndex] : undefined;

        const newItem: GalleryItem = {
            id: existingId || `${type === 'image' ? 'img' : 'vid'}-${Date.now()}`,
            type: type,
            cloudinary_url: cloudinaryUrl,
            title: title,
            category: type === 'image' ? 'Images' : 'Videos',
            createdAt: existingItem?.createdAt || new Date().toISOString(),
        };

        if (type === 'video') {
            newItem.title2 = title2 || '';
            newItem.description = description || '';
            newItem.links = {
                youtube: youtube || '',
                facebook: facebook || '',
                instagram: instagram || '',
            };
        }

        if (existingId && existingIndex !== -1) {
            galleryData[existingIndex] = { ...galleryData[existingIndex], ...newItem };
        } else {
            // Add new item at the top
            galleryData.unshift(newItem);
        }

        await fs.writeFile(galleryPath, JSON.stringify(galleryData, null, 4), 'utf-8');

        return NextResponse.json({
            success: true,
            item: newItem,
            message: existingId ? 'Media updated successfully' : 'Media uploaded successfully'
        });

    } catch (error) {
        console.error('Upload error:', error);
        const message = error instanceof Error ? error.message : 'Failed to upload media';
        return NextResponse.json({ error: message || 'Failed to upload media' }, { status: 500 });
    }
}

interface GalleryItem {
    id: string;
    type: 'image' | 'video';
    cloudinary_url: string;
    title: string;
    title2?: string;
    category: 'Images' | 'Videos';
    createdAt?: string;
    description?: string;
    links?: {
        youtube?: string;
        facebook?: string;
        instagram?: string;
    };
}
