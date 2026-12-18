import React from 'react';
import { Card } from '@/components/common/Card';

export const DiagnosisResult: React.FC<{ diagnosis?: string }> = ({ diagnosis }) => {
  return (
    <Card>
      <h2>Diagnosis Result</h2>
      {diagnosis ? <p>{diagnosis}</p> : <p>No diagnosis available.</p>}
    </Card>
  );
};
