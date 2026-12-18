import React from 'react';
import styles from '@/styles/Components.module.css';

interface ChatMessageProps {
  message: string;
  sender: 'user' | 'ai';
  timestamp?: Date;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, sender, timestamp }) => {
  return (
    <div className={`${styles.chatMessage} ${styles[sender]}`}>
      <p>{message}</p>
      {timestamp && <span className={styles.timestamp}>{timestamp.toLocaleTimeString()}</span>}
    </div>
  );
};
