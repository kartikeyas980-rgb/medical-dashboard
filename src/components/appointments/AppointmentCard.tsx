import React from 'react';
import { Card } from '@/components/common/Card';

interface AppointmentCardProps {
  id: string;
  doctorName: string;
  date: string;
  status: string;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({ id, doctorName, date, status }) => {
  return (
    <Card>
      <h3>{doctorName}</h3>
      <p>Date: {date}</p>
      <p>Status: {status}</p>
    </Card>
  );
};
