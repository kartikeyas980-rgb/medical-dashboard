import type { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';
import prisma from '@/lib/prisma';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getSession({ req });

  if (!session) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    try {
      const { title, type, fileUrl } = req.body;

      const record = await prisma.medicalRecord.create({
        data: {
          userId: (session.user as any).id,
          title,
          type,
          fileUrl,
        },
      });

      return res.status(201).json(record);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to upload record' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
