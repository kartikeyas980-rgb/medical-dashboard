import React from 'react';
import { Card } from '@/components/common/Card';

export const PatientList: React.FC<{ patients?: any[] }> = ({ patients = [] }) => {
  return (
    <Card>
      <h2>My Patients</h2>
      {patients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <ul>
          {patients.map((patient) => (
            <li key={patient.id}>{patient.name}</li>
          ))}
        </ul>
      )}
    </Card>
  );
};
