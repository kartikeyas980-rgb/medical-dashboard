import React from 'react';
import { Card } from '@/components/common/Card';

export const AppointmentList: React.FC<{ appointments?: any[] }> = ({ appointments = [] }) => {
  return (
    <Card>
      <h2>Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <ul>
          {appointments.map((apt) => (
            <li key={apt.id}>{apt.reason} - {apt.status}</li>
          ))}
        </ul>
      )}
    </Card>
  );
};
