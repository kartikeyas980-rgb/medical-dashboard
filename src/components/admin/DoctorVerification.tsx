import React from 'react';
import { Card } from '@/components/common/Card';

export const DoctorVerification: React.FC<{ doctors?: any[] }> = ({ doctors = [] }) => {
  return (
    <Card>
      <h2>Doctor Verification</h2>
      {doctors.length === 0 ? (
        <p>No doctors pending verification.</p>
      ) : (
        <ul>
          {doctors.map((doctor) => (
            <li key={doctor.id}>{doctor.name} - {doctor.isVerified ? 'Verified' : 'Pending'}</li>
          ))}
        </ul>
      )}
    </Card>
  );
};
