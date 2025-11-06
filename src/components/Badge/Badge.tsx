import { CSSProperties } from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  text: string;
  color?: string;
  backgroundColor?: string;
}

export const Badge = ({ text, color, backgroundColor }: BadgeProps) => {
  const style: CSSProperties = {
    color,
    backgroundColor,
  };

  return (
    <span className={styles.badge} style={style}>
      {text}
    </span>
  );
};
