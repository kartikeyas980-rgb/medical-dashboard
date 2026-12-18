import type { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getSession({ req });

  if (!session) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    // AI chat logic would go here
    try {
      const { message } = req.body;
      
      // Placeholder response
      return res.status(200).json({
        response: 'This is a placeholder AI response',
        message,
      });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to process chat' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
