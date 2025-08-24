import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react-native';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  price: number;
  attendees: number;
  image: string;
  organizer: string;
}

interface EventCardProps {
  event: Event;
  onPress?: () => void;
}

export default function EventCard({ event, onPress }: EventCardProps) {
  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `₦${price.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: event.image }} style={styles.image} />
      
      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.organizer}>by {event.organizer}</Text>
        <Text style={styles.description} numberOfLines={2}>{event.description}</Text>
        
        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <Calendar size={16} color="#6B7280" />
            <Text style={styles.metaText}>{formatDate(event.date)}</Text>
          </View>
          
          <View style={styles.metaItem}>
            <MapPin size={16} color="#6B7280" />
            <Text style={styles.metaText} numberOfLines={1}>{event.venue}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <DollarSign size={16} color="#22C55E" />
            <Text style={styles.price}>{formatPrice(event.price)}</Text>
          </View>
          
          <View style={styles.attendeeContainer}>
            <Users size={16} color="#6B7280" />
            <Text style={styles.attendeeText}>{event.attendees}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  organizer: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#2563EB',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 16,
  },
  metaContainer: {
    gap: 8,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  price: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#22C55E',
  },
  attendeeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  attendeeText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
});