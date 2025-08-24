export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  address?: string;
  image?: string;
  organizer: {
    id: string;
    name: string;
    email: string;
  };
  ticketTypes: TicketType[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TicketType {
  id: string;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  sold: number;
  isActive: boolean;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  ticketTypeId: string;
  qrCode: string;
  status: 'active' | 'used' | 'expired' | 'cancelled';
  purchaseDate: string;
  checkInDate?: string;
  paymentId?: string;
}

export interface CheckIn {
  id: string;
  ticketId: string;
  eventId: string;
  userId: string;
  checkInTime: string;
  location?: {
    latitude: number;
    longitude: number;
  };
}