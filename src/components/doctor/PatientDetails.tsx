import React from 'react';
import { Card } from '@/components/common/Card';

export const PatientDetails: React.FC<{ patientId?: string }> = ({ patientId }) => {
  return (
    <Card>
      <h2>Patient Details</h2>
      <p>Patient ID: {patientId}</p>
    </Card>
  );
};
