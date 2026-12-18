import React from 'react';
import { Card } from '@/components/common/Card';

interface ConsultationCardProps {
  id: string;
  patientName: string;
  date: string;
  status: string;
}

export const ConsultationCard: React.FC<ConsultationCardProps> = ({ id, patientName, date, status }) => {
  return (
    <Card>
      <h3>{patientName}</h3>
      <p>Date: {date}</p>
      <p>Status: {status}</p>
    </Card>
  );
};
