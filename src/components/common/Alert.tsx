import React, { ReactNode } from 'react';
import styles from '@/styles/Components.module.css';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div className={`${styles.alert} ${styles[`alert-${type}`]}`}>
      <div className={styles.alertContent}>{message}</div>
      {onClose && (
        <button onClick={onClose} className={styles.alertClose}>
          ×
        </button>
      )}
    </div>
  );
};
