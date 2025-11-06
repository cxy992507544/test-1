import { CSSProperties, ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'default' | 'text';
  onClick?: () => void;
  style?: CSSProperties;
}

export const Button = ({ children, variant = 'default', onClick, style }: ButtonProps) => {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};
