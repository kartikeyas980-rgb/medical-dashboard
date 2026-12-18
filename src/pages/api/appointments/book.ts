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
      const { doctorId, appointmentDate, reason } = req.body;

      const appointment = await prisma.appointment.create({
        data: {
          userId: (session.user as any).id,
          doctorId,
          appointmentDate: new Date(appointmentDate),
          reason,
        },
      });

      return res.status(201).json(appointment);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to book appointment' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
