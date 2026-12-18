import React from 'react';
import { Card } from '@/components/common/Card';

export const RecordDetail: React.FC<{ recordId?: string }> = ({ recordId }) => {
  return (
    <Card>
      <h2>Record Detail</h2>
      <p>Record ID: {recordId}</p>
    </Card>
  );
};
