import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';
import { User, Settings, Bell, CreditCard, Shield, LogOut, ToggleLeft, ToggleRight, Phone, CircleHelp as HelpCircle } from 'lucide-react-native';
import NotificationSettings from '@/components/NotificationSettings';
import PrivacySettings from '@/components/PrivacySettings';
import AppSettings from '@/components/AppSettings';
import ContactModal from '@/components/ContactModal';
import PaymentModal from '@/components/PaymentModal';

export default function ProfileScreen() {
  const { user, signOut, switchRole } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showAppSettings, setShowAppSettings] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: signOut }
      ]
    );
  };

  const handleRoleSwitch = () => {
    const newRole = user?.role === 'organizer' ? 'attendee' : 'organizer';
    Alert.alert(
      'Switch Mode',
      `Switch to ${newRole} mode?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Switch', onPress: () => switchRole(newRole) }
      ]
    );
  };

  const menuItems = [
    { icon: Bell, label: 'Notifications', onPress: () => setShowNotifications(true) },
    { icon: CreditCard, label: 'Payment Methods', onPress: () => setShowPayment(true) },
    { icon: Shield, label: 'Privacy & Security', onPress: () => setShowPrivacy(true) },
    { icon: Settings, label: 'App Settings', onPress: () => setShowAppSettings(true) },
    { icon: Phone, label: 'Contact Support', onPress: () => setShowContact(true) },
    { icon: HelpCircle, label: 'Help & FAQ', onPress: () => Alert.alert('Help Center', 'Visit our help center at help.planaa.com') },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Manage your account and preferences</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <User size={40} color="#2563EB" />
            </View>
          </View>
          
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          
          <View style={styles.roleContainer}>
            <Text style={styles.roleLabel}>Current Mode:</Text>
            <Text style={styles.currentRole}>
              {user?.role === 'organizer' ? 'Event Organizer' : 'Event Attendee'}
            </Text>
          </View>

          <Pressable style={styles.roleSwitchButton} onPress={handleRoleSwitch}>
            {user?.role === 'organizer' ? (
              <ToggleRight size={24} color="#22C55E" />
            ) : (
              <ToggleLeft size={24} color="#6B7280" />
            )}
            <Text style={styles.roleSwitchText}>
              Switch to {user?.role === 'organizer' ? 'Attendee' : 'Organizer'} Mode
            </Text>
          </Pressable>
        </View>

        <View style={styles.menuSection}>
          {menuItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Pressable key={index} style={styles.menuItem} onPress={item.onPress}>
                <View style={styles.menuItemLeft}>
                  <IconComponent size={20} color="#6B7280" />
                  <Text style={styles.menuItemText}>{item.label}</Text>
                </View>
                <Text style={styles.menuItemArrow}>›</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>About Planaa</Text>
          <Text style={styles.aboutText}>
            Planaa makes event management simple and accessible. Create amazing events or discover experiences happening around you.
          </Text>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>

        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          <LogOut size={20} color="#EF4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>

      {showNotifications && (
        <NotificationSettings onClose={() => setShowNotifications(false)} />
      )}

      {showPrivacy && (
        <PrivacySettings onClose={() => setShowPrivacy(false)} />
      )}

      {showAppSettings && (
        <AppSettings onClose={() => setShowAppSettings(false)} />
      )}

      <ContactModal 
        visible={showContact} 
        onClose={() => setShowContact(false)} 
      />

      <PaymentModal
        visible={showPayment}
        onClose={() => setShowPayment(false)}
        onSuccess={(paymentId) => Alert.alert('Success', `Payment method added: ${paymentId}`)}
        amount={0}
        eventTitle="Payment Method Setup"
        ticketType="Setup"
      />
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
  profileSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EBF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 16,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  roleLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  currentRole: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#2563EB',
  },
  roleSwitchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
  },
  roleSwitchText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#374151',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#374151',
  },
  menuItemArrow: {
    fontSize: 20,
    color: '#9CA3AF',
  },
  aboutSection: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  aboutTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 12,
  },
  versionText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  signOutText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#EF4444',
  },
});