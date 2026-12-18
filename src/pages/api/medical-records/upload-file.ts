import type { NextApiRequest, NextApiResponse } from 'next';
import { promises as fs } from 'fs';
import path from 'path';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { filename, content } = req.body || {};
    if (!filename || !content) {
      return res.status(400).json({ error: 'Missing filename or content' });
    }

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    // content can be a data URL or raw base64; extract mime and payload
    let base64: string;
    let mime: string | null = null;
    const matches = typeof content === 'string' && content.match(/^data:(.+);base64,(.+)$/);
    if (matches) {
      mime = matches[1];
      base64 = matches[2];
    } else if (typeof content === 'string') {
      base64 = content.replace(/^data:.*;base64,/, '');
    } else {
      return res.status(400).json({ error: 'Invalid content' });
    }

    const buffer = Buffer.from(base64, 'base64');

    // Validate size (limit to 5MB)
    const MAX_BYTES = 5 * 1024 * 1024;
    if (buffer.length > MAX_BYTES) {
      return res.status(413).json({ error: 'File too large (max 5MB)' });
    }

    // Validate mime types (images and pdf)
    const allowed = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'application/pdf'];
    if (mime && !allowed.includes(mime.toLowerCase())) {
      return res.status(415).json({ error: 'Unsupported media type' });
    }

    // sanitize filename
    const safeName = filename.replace(/[^a-zA-Z0-9_.-]/g, '_');
    const filePath = path.join(uploadsDir, safeName);
    await fs.writeFile(filePath, buffer);

    const fileUrl = `/uploads/${encodeURIComponent(safeName)}`;
    return res.status(201).json({ fileUrl });
  } catch (err) {
    console.error('upload-file error', err);
    return res.status(500).json({ error: 'Failed to save file' });
  }
}
