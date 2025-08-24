import { View, Text, StyleSheet, Pressable, Switch } from 'react-native';
import { useState } from 'react';
import { Bell, Calendar, DollarSign, Users, MessageSquare } from 'lucide-react-native';

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  icon: any;
  enabled: boolean;
}

interface NotificationSettingsProps {
  onClose: () => void;
}

export default function NotificationSettings({ onClose }: NotificationSettingsProps) {
  const [settings, setSettings] = useState<NotificationSetting[]>([
    {
      id: 'event_reminders',
      title: 'Event Reminders',
      description: 'Get notified about upcoming events you\'re attending',
      icon: Calendar,
      enabled: true,
    },
    {
      id: 'payment_updates',
      title: 'Payment Updates',
      description: 'Receive notifications about payment confirmations and receipts',
      icon: DollarSign,
      enabled: true,
    },
    {
      id: 'new_events',
      title: 'New Events',
      description: 'Discover new events from organizers you follow',
      icon: Bell,
      enabled: false,
    },
    {
      id: 'attendee_updates',
      title: 'Attendee Updates',
      description: 'Get notified when someone joins your events',
      icon: Users,
      enabled: true,
    },
    {
      id: 'marketing',
      title: 'Marketing & Promotions',
      description: 'Receive updates about special offers and promotions',
      icon: MessageSquare,
      enabled: false,
    },
  ]);

  const toggleSetting = (id: string) => {
    setSettings(prev =>
      prev.map(setting =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
      )
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notification Settings</Text>
        <Pressable style={styles.closeButton} onPress={onClose}>
          <X size={24} color="#6B7280" />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>
          Choose which notifications you'd like to receive to stay updated on your events.
        </Text>

        <View style={styles.settingsContainer}>
          {settings.map((setting) => {
            const IconComponent = setting.icon;
            return (
              <View key={setting.id} style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <View style={styles.iconContainer}>
                    <IconComponent size={20} color="#2563EB" />
                  </View>
                  <View style={styles.settingText}>
                    <Text style={styles.settingTitle}>{setting.title}</Text>
                    <Text style={styles.settingDescription}>{setting.description}</Text>
                  </View>
                </View>
                <Switch
                  value={setting.enabled}
                  onValueChange={() => toggleSetting(setting.id)}
                  trackColor={{ false: '#E5E7EB', true: '#DBEAFE' }}
                  thumbColor={setting.enabled ? '#2563EB' : '#9CA3AF'}
                />
              </View>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            You can change these settings anytime. Some notifications may be required for security and account updates.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
  },
  closeButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 24,
  },
  settingsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#EBF3FF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#1E293B',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    lineHeight: 18,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
  },
  footerText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 16,
  },
});