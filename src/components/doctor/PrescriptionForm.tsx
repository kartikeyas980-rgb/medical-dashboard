import React from 'react';
import { Card } from '@/components/common/Card';
import styles from '@/styles/Components.module.css';

export const PrescriptionForm: React.FC<{ onSubmit?: (data: any) => void }> = ({ onSubmit }) => {
  return (
    <Card>
      <h2>Create Prescription</h2>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit?.({}); }} className={styles.form}>
        <input type="text" placeholder="Medication" className={styles.input} required />
        <input type="text" placeholder="Dosage" className={styles.input} required />
        <textarea placeholder="Instructions" className={styles.textarea} required></textarea>
        <button type="submit" className={styles.button}>Create Prescription</button>
      </form>
    </Card>
  );
};
