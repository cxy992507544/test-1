import { useState } from 'react';
import { Ticket } from '@/types/ticket';
import { Badge } from '@/components/Badge';
import { AvatarGroup } from '@/components/AvatarGroup';
import { Button } from '@/components/Button';
import { TICKET_TYPE_CONFIG } from '@/constants';
import styles from './TicketCard.module.css';

interface TicketCardProps {
  ticket: Ticket;
  borderColor: string;
  onAction?: () => void;
  actionText?: string;
  showSubTickets?: boolean;
}

export const TicketCard = ({
  ticket,
  borderColor,
  onAction,
  actionText,
  showSubTickets = false,
}: TicketCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const typeConfig = TICKET_TYPE_CONFIG[ticket.type];

  if (showSubTickets) {
    return (
      <div className={styles.historyCard}>
        <div className={styles.historyHeader}>
          <div
            className={`${styles.expandIcon} ${isExpanded ? styles.expanded : ''}`}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            ▶
          </div>
          <div className={styles.historyLeft}>
            <div className={styles.badges}>
              <Badge text={typeConfig.label} backgroundColor="#E6F7FF" color="#1890FF" />
              {ticket.priority && (
                <Badge text={ticket.priority} backgroundColor="#FFF7E6" color="#FA8C16" />
              )}
            </div>
            <div className={styles.historyTitle}>{ticket.title}</div>
            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <span className={styles.label}>创建者</span>
                <AvatarGroup users={[ticket.creator]} size={20} />
              </div>
              <div className={styles.metaItem}>
                <span className={styles.label}>协作者</span>
                <AvatarGroup users={ticket.assignees} size={20} />
              </div>
            </div>
          </div>
          <div className={styles.historyRight}>
            <div className={styles.historyTime}>
              {ticket.startTime} 至 {ticket.endTime}
            </div>
            <div className={styles.owner}>
              属于资料包副组长(资料-{ticket.ownerId})
            </div>
            <div className={styles.historyActions}>
              {!isExpanded && ticket.subTickets && ticket.subTickets.length > 0 && (
                <span className={styles.subTicketCount}>···</span>
              )}
              <button className={styles.moreBtn}>⋮</button>
            </div>
          </div>
        </div>

        {isExpanded && ticket.subTickets && ticket.subTickets.length > 0 && (
          <div className={styles.subTickets}>
            {ticket.subTickets.map((subTicket) => (
              <div key={subTicket.id} className={styles.subTicket}>
                <div className={styles.subTicketContent}>
                  <span className={styles.subTicketTitle}>{subTicket.title}</span>
                  <div className={styles.subTicketRight}>
                    <Badge text={subTicket.status} backgroundColor="#F0F0F0" color="#8C8C8C" />
                    <span className={styles.subTicketTime}>
                      🕐 {subTicket.startTime} - 🕐 {subTicket.endTime}
                    </span>
                    <span className={styles.subTicketOwner}>
                      属于资料包副组长(资料-{subTicket.ownerId})
                    </span>
                    <span className={styles.subTicketExecutor}>{subTicket.executor}</span>
                    {subTicket.hasAction && (
                      <button className={styles.subTicketDeleteBtn}>🗑</button>
                    )}
                    {!subTicket.hasAction && <button className={styles.moreBtn}>⋮</button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.card} style={{ borderLeftColor: borderColor }}>
      <div className={styles.left}>
        <div className={styles.badges}>
          <Badge text={typeConfig.label} backgroundColor="#E6F7FF" color="#1890FF" />
          {ticket.priority && (
            <Badge text={ticket.priority} backgroundColor="#FFF7E6" color="#FA8C16" />
          )}
        </div>
        
        <div className={styles.titleRow}>
          <div className={styles.title}>{ticket.title}</div>
          {ticket.subtitle && <div className={styles.subtitle}>≫ {ticket.subtitle}</div>}
        </div>
        
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.label}>创建者</span>
            <AvatarGroup users={[ticket.creator]} size={20} />
          </div>
          <div className={styles.metaItem}>
            <span className={styles.label}>协作者</span>
            <AvatarGroup users={ticket.assignees} size={20} />
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.timeSection}>
          <div className={styles.time}>{ticket.startTime}</div>
          <div className={styles.time}>{ticket.endTime}</div>
        </div>
        
        <div className={styles.owner}>
          属于资料包副组长(资料-{ticket.ownerId})
        </div>
        
        {actionText && (
          <div className={styles.actions}>
            <Button variant="primary" onClick={onAction}>
              {actionText}
            </Button>
            <button className={styles.moreBtn}>⋮</button>
          </div>
        )}
      </div>
    </div>
  );
};
