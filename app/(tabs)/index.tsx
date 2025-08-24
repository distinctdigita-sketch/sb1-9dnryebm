import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';
import { Search, MapPin, Calendar, Users } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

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

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Summit Lagos 2025',
    description: 'Join industry leaders for insights into the future of technology',
    date: '2025-02-15',
    venue: 'Eko Hotel, Lagos',
    price: 5000,
    attendees: 120,
    image: 'https://images.pexels.com/photos/1181373/pexels-photo-1181373.jpeg',
    organizer: 'TechHub Lagos',
  },
  {
    id: '2',
    title: 'Lagos Food Festival',
    description: 'Celebrate the diverse culinary heritage of Lagos',
    date: '2025-02-20',
    venue: 'Tafawa Balewa Square',
    price: 0,
    attendees: 300,
    image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg',
    organizer: 'Lagos Tourism Board',
  },
  {
    id: '3',
    title: 'Startup Pitch Night',
    description: 'Watch promising startups pitch their ideas to investors',
    date: '2025-02-25',
    venue: 'CcHUB, Yaba',
    price: 2000,
    attendees: 85,
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg',
    organizer: 'Nigeria Startup Scene',
  },
  {
    id: '4',
    title: 'Digital Marketing Workshop',
    description: 'Learn the latest digital marketing strategies and tools',
    date: '2025-03-01',
    venue: 'Zone Tech Park, Gbagada',
    price: 3500,
    attendees: 65,
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    organizer: 'Digital Skills Academy',
  },
  {
    id: '5',
    title: 'Afrobeats Concert',
    description: 'Experience the best of Afrobeats music with top artists',
    date: '2025-03-05',
    venue: 'Eko Atlantic City',
    price: 8000,
    attendees: 500,
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
    organizer: 'Lagos Music Festival',
  },
  {
    id: '6',
    title: 'Art & Culture Exhibition',
    description: 'Discover contemporary African art and cultural heritage',
    date: '2025-03-10',
    venue: 'National Theatre, Iganmu',
    price: 1500,
    attendees: 180,
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg',
    organizer: 'African Art Foundation',
  },
  {
    id: '7',
    title: 'Fitness Bootcamp',
    description: 'High-intensity workout session for all fitness levels',
    date: '2025-03-12',
    venue: 'Tarkwa Bay Beach',
    price: 2500,
    attendees: 45,
    image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg',
    organizer: 'FitLagos Community',
  },
  {
    id: '8',
    title: 'Photography Masterclass',
    description: 'Learn professional photography techniques from experts',
    date: '2025-03-15',
    venue: 'Freedom Park, Lagos Island',
    price: 4000,
    attendees: 30,
    image: 'https://images.pexels.com/photos/1983032/pexels-photo-1983032.jpeg',
    organizer: 'Lagos Photography Club',
  },
];

export default function HomeScreen() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState<Event[]>(mockEvents);

  useEffect(() => {
    if (!user) {
      router.replace('/(auth)');
    }
  }, [user]);

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.venue.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  if (user?.role === 'organizer') {
    return (
      <View style={styles.container}>
        <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
          <Text style={styles.title}>My Events</Text>
          <Text style={styles.subtitle}>Manage your events and track performance</Text>
        </Animated.View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <Animated.View entering={FadeInDown.delay(200)} style={styles.statsContainer}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>3</Text>
                <Text style={styles.statLabel}>Active Events</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>1,285</Text>
                <Text style={styles.statLabel}>Total Tickets</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>₦42k</Text>
                <Text style={styles.statLabel}>Revenue</Text>
              </View>
            </Animated.View>

            <View style={styles.eventsSection}>
              <Text style={styles.sectionTitle}>Your Events</Text>
              {filteredEvents.map((event, index) => (
                <Animated.View 
                  key={event.id} 
                  entering={FadeInDown.delay(300 + index * 100)}
                  style={styles.eventCard}
                >
                  <Image source={{ uri: event.image }} style={styles.eventImage} />
                  <View style={styles.eventContent}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <View style={styles.eventMeta}>
                      <View style={styles.metaItem}>
                        <Calendar size={16} color="#6B7280" />
                        <Text style={styles.metaText}>{formatDate(event.date)}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <Users size={16} color="#6B7280" />
                        <Text style={styles.metaText}>{event.attendees} attending</Text>
                      </View>
                    </View>
                  </View>
                </Animated.View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
        <Text style={styles.title}>Discover Events</Text>
        <Text style={styles.subtitle}>Find amazing experiences near you</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200)} style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Search size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchField}
            placeholder="Search events..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {filteredEvents.map((event, index) => (
            <Animated.Pressable 
              key={event.id} 
              entering={FadeInDown.delay(300 + index * 100)}
              style={styles.eventCard}
            >
              <Image source={{ uri: event.image }} style={styles.eventImage} />
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventDescription}>{event.description}</Text>
                
                <View style={styles.eventMeta}>
                  <View style={styles.metaItem}>
                    <Calendar size={16} color="#6B7280" />
                    <Text style={styles.metaText}>{formatDate(event.date)}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <MapPin size={16} color="#6B7280" />
                    <Text style={styles.metaText}>{event.venue}</Text>
                  </View>
                </View>

                <View style={styles.eventFooter}>
                  <Text style={styles.eventPrice}>{formatPrice(event.price)}</Text>
                  <View style={styles.attendeeCount}>
                    <Users size={16} color="#22C55E" />
                    <Text style={styles.attendeeText}>{event.attendees} attending</Text>
                  </View>
                </View>
              </View>
            </Animated.Pressable>
          ))}
        </View>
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
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchField: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#1E293B',
  },
  content: {
    padding: 20,
    gap: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#2563EB',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  eventsSection: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 8,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  eventImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#F1F5F9',
  },
  eventContent: {
    padding: 16,
  },
  eventTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 8,
  },
  eventDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 16,
  },
  eventMeta: {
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
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventPrice: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#22C55E',
  },
  attendeeCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  attendeeText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#22C55E',
  },
});