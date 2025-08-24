import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import { QrCode, Calendar, MapPin, Clock, Share } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface Ticket {
  id: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  ticketType: string;
  qrCode: string;
  status: 'active' | 'used' | 'expired';
}

const mockTickets: Ticket[] = [
  {
    id: '1',
    eventTitle: 'Tech Summit Lagos 2025',
    eventDate: '2025-02-15',
    eventTime: '9:00 AM',
    venue: 'Eko Hotel, Lagos',
    ticketType: 'General',
    qrCode: 'TICKET_1_QR_CODE',
    status: 'active',
  },
  {
    id: '2',
    eventTitle: 'Lagos Food Festival',
    eventDate: '2025-02-20',
    eventTime: '12:00 PM',
    venue: 'Tafawa Balewa Square',
    ticketType: 'VIP',
    qrCode: 'TICKET_2_QR_CODE',
    status: 'active',
  },
  {
    id: '3',
    eventTitle: 'Digital Marketing Workshop',
    eventDate: '2025-03-01',
    eventTime: '10:00 AM',
    venue: 'Zone Tech Park, Gbagada',
    ticketType: 'Early Bird',
    qrCode: 'TICKET_3_QR_CODE',
    status: 'active',
  },
  {
    id: '4',
    eventTitle: 'Afrobeats Concert',
    eventDate: '2025-03-05',
    eventTime: '7:00 PM',
    venue: 'Eko Atlantic City',
    ticketType: 'VIP',
    qrCode: 'TICKET_4_QR_CODE',
    status: 'active',
  },
  {
    id: '5',
    eventTitle: 'Photography Masterclass',
    eventDate: '2025-03-15',
    eventTime: '2:00 PM',
    venue: 'Freedom Park, Lagos Island',
    ticketType: 'General',
    qrCode: 'TICKET_5_QR_CODE',
    status: 'used',
  },
];

export default function TicketsScreen() {
  const [tickets] = useState<Ticket[]>(mockTickets);

  const showQRCode = (ticket: Ticket) => {
    Alert.alert(
      'QR Code',
      `Show this QR code at the event entrance:\n\n${ticket.qrCode}`,
      [{ text: 'OK' }]
    );
  };

  const shareTicket = (ticket: Ticket) => {
    Alert.alert(
      'Share Ticket',
      `Share your ticket for ${ticket.eventTitle}`,
      [{ text: 'Cancel' }, { text: 'Share' }]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'active':
        return { backgroundColor: '#DCFCE7', color: '#166534' };
      case 'used':
        return { backgroundColor: '#FEF3C7', color: '#92400E' };
      case 'expired':
        return { backgroundColor: '#FEE2E2', color: '#991B1B' };
      default:
        return { backgroundColor: '#F3F4F6', color: '#6B7280' };
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tickets</Text>
        <Text style={styles.subtitle}>Your event tickets and passes</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {tickets.length === 0 ? (
          <View style={styles.emptyState}>
            <QrCode size={64} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No Tickets Yet</Text>
            <Text style={styles.emptyText}>
              When you register for events, your tickets will appear here
            </Text>
          </View>
        ) : (
          <View style={styles.ticketsContainer}>
            {tickets.map((ticket, index) => (
              <Animated.View 
                key={ticket.id} 
                entering={FadeInDown.delay(index * 100)}
                style={styles.ticketCard}
              >
                <View style={styles.ticketHeader}>
                  <Text style={styles.eventTitle}>{ticket.eventTitle}</Text>
                  <View style={[styles.statusBadge, getStatusStyle(ticket.status)]}>
                    <Text style={[styles.statusText, { color: getStatusStyle(ticket.status).color }]}>
                      {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                    </Text>
                  </View>
                </View>

                <View style={styles.ticketInfo}>
                  <View style={styles.infoRow}>
                    <Calendar size={16} color="#6B7280" />
                    <Text style={styles.infoText}>{formatDate(ticket.eventDate)}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Clock size={16} color="#6B7280" />
                    <Text style={styles.infoText}>{ticket.eventTime}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <MapPin size={16} color="#6B7280" />
                    <Text style={styles.infoText}>{ticket.venue}</Text>
                  </View>
                </View>

                <View style={styles.ticketTypeContainer}>
                  <Text style={styles.ticketTypeLabel}>Ticket Type:</Text>
                  <Text style={styles.ticketType}>{ticket.ticketType}</Text>
                </View>

                <View style={styles.ticketActions}>
                  <Pressable 
                    style={[styles.actionButton, styles.primaryAction]}
                    onPress={() => showQRCode(ticket)}
                  >
                    <QrCode size={20} color="#FFFFFF" />
                    <Text style={styles.primaryActionText}>Show QR Code</Text>
                  </Pressable>

                  <Pressable 
                    style={[styles.actionButton, styles.secondaryAction]}
                    onPress={() => shareTicket(ticket)}
                  >
                    <Share size={20} color="#2563EB" />
                    <Text style={styles.secondaryActionText}>Share</Text>
                  </Pressable>
                </View>
              </Animated.View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  ticketsContainer: {
    gap: 16,
  },
  ticketCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  eventTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    flex: 1,
    marginRight: 12,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  ticketInfo: {
    gap: 12,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  ticketTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },
  ticketTypeLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginRight: 8,
  },
  ticketType: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#2563EB',
  },
  ticketActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  primaryAction: {
    backgroundColor: '#2563EB',
  },
  secondaryAction: {
    backgroundColor: '#EBF3FF',
    borderWidth: 1,
    borderColor: '#2563EB',
  },
  primaryActionText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
  secondaryActionText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
});