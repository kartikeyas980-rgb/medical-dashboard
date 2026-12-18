import React from 'react';
import { Card } from '@/components/common/Card';
import styles from '@/styles/Components.module.css';

export const DoctorSelector: React.FC<{ doctors?: any[]; onSelect?: (doctorId: string) => void }> = ({ 
  doctors = [], 
  onSelect 
}) => {
  return (
    <Card>
      <h2>Select Doctor</h2>
      <select onChange={(e) => onSelect?.(e.target.value)} className={styles.select}>
        <option value="">-- Choose a doctor --</option>
        {doctors.map((doctor) => (
          <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
        ))}
      </select>
    </Card>
  );
};
