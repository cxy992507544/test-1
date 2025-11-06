import styles from './Avatar.module.css';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: number;
}

export const Avatar = ({ src, alt = 'avatar', size = 24 }: AvatarProps) => {
  return (
    <img
      className={styles.avatar}
      src={src || '/default-avatar.png'}
      alt={alt}
      style={{ width: size, height: size }}
    />
  );
};
