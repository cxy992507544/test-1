import { useMemo } from 'react';
import { TicketSection } from '@/components/TicketSection';
import { TicketCard } from '@/components/TicketCard';
import { TicketStatus } from '@/types/ticket';
import { TICKET_STATUS_CONFIG } from '@/constants';
import { mockTickets } from '@/data/mockData';
import styles from './TicketManagement.module.css';

export const TicketManagement = () => {
  const groupedTickets = useMemo(() => {
    return {
      [TicketStatus.IN_PROGRESS]: mockTickets.filter(
        (t) => t.status === TicketStatus.IN_PROGRESS
      ),
      [TicketStatus.PENDING]: mockTickets.filter((t) => t.status === TicketStatus.PENDING),
      [TicketStatus.OPEN]: mockTickets.filter((t) => t.status === TicketStatus.OPEN),
      [TicketStatus.HISTORY]: mockTickets.filter((t) => t.status === TicketStatus.HISTORY),
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.pageTitle}>我的通道 (999)</h2>
        <div className={styles.actions}>
          <span className={styles.search}>搜索</span>
          <span className={styles.filter}>工单筛选</span>
        </div>
      </div>

      <div className={styles.content}>
        <TicketSection title="进行中">
          {groupedTickets[TicketStatus.IN_PROGRESS].map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              borderColor={TICKET_STATUS_CONFIG[TicketStatus.IN_PROGRESS].color}
              actionText="进入看板"
            />
          ))}
        </TicketSection>

        <TicketSection title="暂停中">
          {groupedTickets[TicketStatus.PENDING].map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              borderColor={TICKET_STATUS_CONFIG[TicketStatus.PENDING].color}
              actionText="继续看板"
            />
          ))}
        </TicketSection>

        <TicketSection title="未开始">
          {groupedTickets[TicketStatus.OPEN].map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              borderColor={TICKET_STATUS_CONFIG[TicketStatus.OPEN].color}
              actionText="开始看板"
            />
          ))}
        </TicketSection>

        <TicketSection title="历史数据">
          {groupedTickets[TicketStatus.HISTORY].map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              borderColor={TICKET_STATUS_CONFIG[TicketStatus.HISTORY].color}
              showSubTickets
            />
          ))}
        </TicketSection>
      </div>
    </div>
  );
};
