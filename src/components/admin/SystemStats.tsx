import React from 'react';
import { Card } from '@/components/common/Card';

export const SystemStats: React.FC = () => {
  return (
    <Card>
      <h2>System Statistics</h2>
      <div>
        <p>Total Users: -</p>
        <p>Total Appointments: -</p>
        <p>Verified Doctors: -</p>
      </div>
    </Card>
  );
};
