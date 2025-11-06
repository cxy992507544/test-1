import { User } from '@/types/ticket';
import { Avatar } from '@/components/Avatar';
import styles from './AvatarGroup.module.css';

interface AvatarGroupProps {
  users: User[];
  maxCount?: number;
  size?: number;
}

export const AvatarGroup = ({ users, maxCount = 3, size = 24 }: AvatarGroupProps) => {
  const displayUsers = users.slice(0, maxCount);
  const remainingCount = users.length - maxCount;

  return (
    <div className={styles.avatarGroup}>
      {displayUsers.map((user) => (
        <Avatar key={user.id} src={user.avatar} alt={user.name} size={size} />
      ))}
      {remainingCount > 0 && (
        <span className={styles.more} style={{ width: size, height: size }}>
          +{remainingCount}
        </span>
      )}
    </div>
  );
};
