import { Event, TicketType, Ticket } from '@/types/events';

class EventService {
  private events: Event[] = [];
  private tickets: Ticket[] = [];

  async createEvent(eventData: Partial<Event>): Promise<Event> {
    const event: Event = {
      id: Math.random().toString(),
      title: eventData.title || '',
      description: eventData.description || '',
      date: eventData.date || '',
      time: eventData.time || '',
      venue: eventData.venue || '',
      image: eventData.image,
      organizer: eventData.organizer || { id: '', name: '', email: '' },
      ticketTypes: eventData.ticketTypes || [],
      isPublished: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.events.push(event);
    return event;
  }

  async getEvents(): Promise<Event[]> {
    return this.events.filter(event => event.isPublished);
  }

  async getEventById(id: string): Promise<Event | null> {
    return this.events.find(event => event.id === id) || null;
  }

  async updateEvent(id: string, updates: Partial<Event>): Promise<Event | null> {
    const eventIndex = this.events.findIndex(event => event.id === id);
    if (eventIndex === -1) return null;

    this.events[eventIndex] = {
      ...this.events[eventIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return this.events[eventIndex];
  }

  async deleteEvent(id: string): Promise<boolean> {
    const eventIndex = this.events.findIndex(event => event.id === id);
    if (eventIndex === -1) return false;

    this.events.splice(eventIndex, 1);
    return true;
  }

  async purchaseTicket(eventId: string, ticketTypeId: string, userId: string): Promise<Ticket> {
    const ticket: Ticket = {
      id: Math.random().toString(),
      eventId,
      userId,
      ticketTypeId,
      qrCode: `TICKET_${Math.random().toString(36).substring(2)}`,
      status: 'active',
      purchaseDate: new Date().toISOString(),
    };

    this.tickets.push(ticket);
    return ticket;
  }

  async getUserTickets(userId: string): Promise<Ticket[]> {
    return this.tickets.filter(ticket => ticket.userId === userId);
  }

  async checkInTicket(qrCode: string): Promise<{ success: boolean; message: string; ticket?: Ticket }> {
    const ticket = this.tickets.find(t => t.qrCode === qrCode);
    
    if (!ticket) {
      return { success: false, message: 'Invalid ticket' };
    }

    if (ticket.status === 'used') {
      return { success: false, message: 'Ticket already used' };
    }

    if (ticket.status === 'expired') {
      return { success: false, message: 'Ticket expired' };
    }

    ticket.status = 'used';
    ticket.checkInDate = new Date().toISOString();

    return { success: true, message: 'Check-in successful', ticket };
  }
}

export const eventService = new EventService();