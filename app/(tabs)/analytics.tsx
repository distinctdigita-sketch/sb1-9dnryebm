import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { ChartBar as BarChart3, TrendingUp, Users, DollarSign, QrCode, Eye } from 'lucide-react-native';

export default function AnalyticsScreen() {
  const stats = [
    { icon: Users, label: 'Total Attendees', value: '505', change: '+12%' },
    { icon: DollarSign, label: 'Revenue', value: '₦14,250', change: '+8%' },
    { icon: QrCode, label: 'Check-ins', value: '342', change: '+15%' },
    { icon: Eye, label: 'Event Views', value: '1,240', change: '+25%' },
  ];

  const recentEvents = [
    { name: 'Tech Summit Lagos', attendees: 120, revenue: 6000, checkIns: 95 },
    { name: 'Lagos Food Festival', attendees: 300, revenue: 0, checkIns: 280 },
    { name: 'Startup Pitch Night', attendees: 85, revenue: 8250, checkIns: 67 },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Track your event performance</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <View key={index} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <IconComponent size={24} color="#2563EB" />
                  <View style={styles.changeContainer}>
                    <TrendingUp size={12} color="#22C55E" />
                    <Text style={styles.changeText}>{stat.change}</Text>
                  </View>
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Events</Text>
            <Pressable style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
            </Pressable>
          </View>

          <View style={styles.eventsContainer}>
            {recentEvents.map((event, index) => (
              <View key={index} style={styles.eventCard}>
                <Text style={styles.eventName}>{event.name}</Text>
                <View style={styles.eventStats}>
                  <View style={styles.eventStat}>
                    <Users size={16} color="#6B7280" />
                    <Text style={styles.eventStatText}>{event.attendees}</Text>
                  </View>
                  <View style={styles.eventStat}>
                    <DollarSign size={16} color="#6B7280" />
                    <Text style={styles.eventStatText}>
                      {event.revenue === 0 ? 'Free' : `₦${event.revenue.toLocaleString()}`}
                    </Text>
                  </View>
                  <View style={styles.eventStat}>
                    <QrCode size={16} color="#6B7280" />
                    <Text style={styles.eventStatText}>{event.checkIns} checked in</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance Overview</Text>
          <View style={styles.chartPlaceholder}>
            <BarChart3 size={48} color="#9CA3AF" />
            <Text style={styles.chartText}>Revenue Chart</Text>
            <Text style={styles.chartSubtext}>Coming Soon</Text>
          </View>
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
  content: {
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    gap: 12,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changeText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#22C55E',
  },
  statValue: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
  },
  viewAllButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  viewAllText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  eventsContainer: {
    gap: 12,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  eventName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 12,
  },
  eventStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  eventStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventStatText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  chartPlaceholder: {
    backgroundColor: '#FFFFFF',
    padding: 40,
    borderRadius: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chartText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#6B7280',
  },
  chartSubtext: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
  },
});