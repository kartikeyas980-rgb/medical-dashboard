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

  if (req.method === 'GET') {
    try {
      const records = await prisma.medicalRecord.findMany({
        where: { userId: (session.user as any).id },
      });
      return res.status(200).json(records);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch records' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
