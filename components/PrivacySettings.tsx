import { View, Text, StyleSheet, Pressable, Switch, Alert } from 'react-native';
import { useState } from 'react';
import { Shield, Eye, Lock, Trash2, Download, X } from 'lucide-react-native';

interface PrivacySetting {
  id: string;
  title: string;
  description: string;
  icon: any;
  enabled: boolean;
  type: 'toggle' | 'action';
}

interface PrivacySettingsProps {
  onClose: () => void;
}

export default function PrivacySettings({ onClose }: PrivacySettingsProps) {
  const [settings, setSettings] = useState<PrivacySetting[]>([
    {
      id: 'profile_visibility',
      title: 'Profile Visibility',
      description: 'Allow other users to see your profile information',
      icon: Eye,
      enabled: true,
      type: 'toggle',
    },
    {
      id: 'event_history',
      title: 'Event History Privacy',
      description: 'Keep your attended events private from other users',
      icon: Shield,
      enabled: false,
      type: 'toggle',
    },
    {
      id: 'data_sharing',
      title: 'Analytics Data Sharing',
      description: 'Help improve Planaa by sharing anonymous usage data',
      icon: Lock,
      enabled: true,
      type: 'toggle',
    },
  ]);

  const actionItems = [
    {
      id: 'download_data',
      title: 'Download My Data',
      description: 'Get a copy of all your personal data',
      icon: Download,
      action: () => Alert.alert('Data Export', 'Your data export will be emailed to you within 24 hours.'),
    },
    {
      id: 'delete_account',
      title: 'Delete Account',
      description: 'Permanently delete your account and all data',
      icon: Trash2,
      action: () => Alert.alert(
        'Delete Account',
        'This action cannot be undone. All your data will be permanently deleted.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: () => Alert.alert('Account Deletion', 'Account deletion request submitted.') }
        ]
      ),
    },
  ];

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
        <Text style={styles.title}>Privacy & Security</Text>
        <Pressable style={styles.closeButton} onPress={onClose}>
          <X size={24} color="#6B7280" />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>
          Control how your information is shared and used within Planaa.
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy Controls</Text>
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
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          <View style={styles.settingsContainer}>
            {actionItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Pressable key={item.id} style={styles.actionItem} onPress={item.action}>
                  <View style={styles.settingLeft}>
                    <View style={[styles.iconContainer, item.id === 'delete_account' && styles.dangerIcon]}>
                      <IconComponent 
                        size={20} 
                        color={item.id === 'delete_account' ? '#EF4444' : '#2563EB'} 
                      />
                    </View>
                    <View style={styles.settingText}>
                      <Text style={[
                        styles.settingTitle,
                        item.id === 'delete_account' && styles.dangerText
                      ]}>
                        {item.title}
                      </Text>
                      <Text style={styles.settingDescription}>{item.description}</Text>
                    </View>
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Your Privacy Matters</Text>
          <Text style={styles.infoText}>
            We're committed to protecting your privacy. Your personal information is encrypted and never shared with third parties without your consent. Read our Privacy Policy for more details.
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 16,
  },
  settingsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  actionItem: {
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
  dangerIcon: {
    backgroundColor: '#FEE2E2',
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
  dangerText: {
    color: '#EF4444',
  },
  settingDescription: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    lineHeight: 18,
  },
  arrow: {
    fontSize: 20,
    color: '#9CA3AF',
  },
  infoSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  infoTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    lineHeight: 18,
  },
});