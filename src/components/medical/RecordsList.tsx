import React from 'react';
import { Card } from '@/components/common/Card';

export const RecordsList: React.FC<{ records?: any[] }> = ({ records = [] }) => {
  return (
    <Card>
      <h2>Medical Records</h2>
      {records.length === 0 ? (
        <p>No medical records found.</p>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {records.map((record) => (
            <div key={record.id || record._id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              {record.fileUrl ? (
                // Use a simple img tag so it works without configuring next/image
                <img
                  src={record.fileUrl}
                  alt={record.title || 'record'}
                  style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 6 }}
                />
              ) : (
                <div style={{ width: 120, height: 80, background: '#f3f4f6', borderRadius: 6 }} />
              )}
              <div>
                <div style={{ fontWeight: 600 }}>{record.title}</div>
                <div style={{ fontSize: 12, color: '#6b7280' }}>{record.type}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
