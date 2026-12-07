import type { NextApiRequest, NextApiResponse } from 'next';
import { client } from '../../utils/client';

// Stream the raw video body ourselves instead of letting Next parse it.
export const config = { api: { bodyParser: false } };

const ALLOWED_TYPES = ['video/mp4', 'video/webm', 'video/ogg'];
// Vercel caps serverless request bodies at 4.5 MB.
const MAX_BYTES = 4.5 * 1024 * 1024;

const readBody = async (req: NextApiRequest) => {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BYTES) throw new Error('too_large');
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks);
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  const contentType = req.headers['content-type'] ?? '';
  if (!ALLOWED_TYPES.includes(contentType)) {
    return res.status(415).json({ error: 'Only MP4, WebM or Ogg videos are allowed.' });
  }

  try {
    const body = await readBody(req);
    const filename = decodeURIComponent(String(req.headers['x-filename'] ?? 'video'));
    const asset = await client.assets.upload('file', body, { contentType, filename });
    return res.status(200).json(asset);
  } catch (err) {
    if ((err as Error).message === 'too_large') {
      return res.status(413).json({ error: 'Videos must be 4.5 MB or smaller.' });
    }
    return res.status(500).json({ error: 'Upload failed.' });
  }
}
