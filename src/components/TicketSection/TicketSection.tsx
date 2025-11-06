import { ReactNode } from 'react';
import styles from './TicketSection.module.css';

interface TicketSectionProps {
  title: string;
  children: ReactNode;
}

export const TicketSection = ({ title, children }: TicketSectionProps) => {
  return (
    <div className={styles.section}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
