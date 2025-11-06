import { TicketStatus } from '@/types/ticket';

export const TICKET_STATUS_CONFIG = {
  [TicketStatus.IN_PROGRESS]: {
    label: '进行中',
    color: '#52C41A',
  },
  [TicketStatus.PENDING]: {
    label: '暂停中',
    color: '#FAAD14',
  },
  [TicketStatus.OPEN]: {
    label: '未开始',
    color: '#D9D9D9',
  },
  [TicketStatus.HISTORY]: {
    label: '历史数据',
    color: '#8C8C8C',
  },
};

export const TICKET_TYPE_CONFIG = {
  INCIDENT: {
    label: '天美',
    color: '#1890FF',
  },
  CHANGE: {
    label: '变更',
    color: '#722ED1',
  },
};
