export enum TicketStatus {
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING = 'PENDING',
  OPEN = 'OPEN',
  HISTORY = 'HISTORY',
}

export enum TicketType {
  INCIDENT = 'INCIDENT',
  CHANGE = 'CHANGE',
}

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Ticket {
  id: string;
  title: string;
  subtitle?: string;
  type: TicketType;
  status: TicketStatus;
  priority: string;
  creator: User;
  assignees: User[];
  startTime: string;
  endTime: string;
  owner: string;
  ownerId: string;
  subTickets?: SubTicket[];
}

export interface SubTicket {
  id: string;
  title: string;
  status: string;
  startTime: string;
  endTime: string;
  owner: string;
  ownerId: string;
  executor: string;
  hasAction?: boolean;
}
