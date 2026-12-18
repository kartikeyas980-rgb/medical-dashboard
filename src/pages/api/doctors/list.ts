import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '@/lib/prisma';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'GET') {
    try {
      const doctors = await prisma.doctorProfile.findMany({
        where: { isVerified: true },
        include: { user: true },
      });

      return res.status(200).json(doctors);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch doctors' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
