import React from 'react';
import { Card } from '@/components/common/Card';
import styles from '@/styles/Components.module.css';

export const BookingForm: React.FC<{ onSubmit?: (data: any) => void }> = ({ onSubmit }) => {
  return (
    <Card>
      <h2>Book Appointment</h2>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit?.({}); }} className={styles.form}>
        <input type="date" className={styles.input} required />
        <textarea placeholder="Reason for visit" className={styles.textarea} required></textarea>
        <button type="submit" className={styles.button}>Book Appointment</button>
      </form>
    </Card>
  );
};
