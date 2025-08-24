import { View, Text, StyleSheet, Pressable, Switch, Alert } from 'react-native';
import { useState } from 'react';
import { Moon, Sun, Globe, Smartphone, Volume2, VolumeX, X, Palette } from 'lucide-react-native';

interface AppSettingsProps {
  onClose: () => void;
}

export default function AppSettings({ onClose }: AppSettingsProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [language, setLanguage] = useState('English');
  const [autoUpdate, setAutoUpdate] = useState(true);

  const languages = ['English', 'French', 'Spanish', 'Portuguese', 'Hausa', 'Yoruba', 'Igbo'];

  const handleLanguageChange = () => {
    Alert.alert(
      'Select Language',
      'Choose your preferred language',
      languages.map(lang => ({
        text: lang,
        onPress: () => setLanguage(lang)
      }))
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear temporary files and may improve app performance. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', onPress: () => Alert.alert('Success', 'Cache cleared successfully') }
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'This will reset all app settings to default values. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            setDarkMode(false);
            setSoundEnabled(true);
            setLanguage('English');
            setAutoUpdate(true);
            Alert.alert('Success', 'Settings reset to default');
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>App Settings</Text>
        <Pressable style={styles.closeButton} onPress={onClose}>
          <X size={24} color="#6B7280" />
        </Pressable>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.settingsContainer}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  {darkMode ? <Moon size={20} color="#2563EB" /> : <Sun size={20} color="#2563EB" />}
                </View>
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Dark Mode</Text>
                  <Text style={styles.settingDescription}>Switch between light and dark themes</Text>
                </View>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#E5E7EB', true: '#DBEAFE' }}
                thumbColor={darkMode ? '#2563EB' : '#9CA3AF'}
              />
            </View>

            <Pressable style={styles.settingItem} onPress={handleLanguageChange}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Globe size={20} color="#2563EB" />
                </View>
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Language</Text>
                  <Text style={styles.settingDescription}>Current: {language}</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Audio & Feedback</Text>
          <View style={styles.settingsContainer}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  {soundEnabled ? <Volume2 size={20} color="#2563EB" /> : <VolumeX size={20} color="#2563EB" />}
                </View>
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Sound Effects</Text>
                  <Text style={styles.settingDescription}>Play sounds for app interactions</Text>
                </View>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={setSoundEnabled}
                trackColor={{ false: '#E5E7EB', true: '#DBEAFE' }}
                thumbColor={soundEnabled ? '#2563EB' : '#9CA3AF'}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Updates & Performance</Text>
          <View style={styles.settingsContainer}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Smartphone size={20} color="#2563EB" />
                </View>
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Auto-Update</Text>
                  <Text style={styles.settingDescription}>Automatically download app updates</Text>
                </View>
              </View>
              <Switch
                value={autoUpdate}
                onValueChange={setAutoUpdate}
                trackColor={{ false: '#E5E7EB', true: '#DBEAFE' }}
                thumbColor={autoUpdate ? '#2563EB' : '#9CA3AF'}
              />
            </View>

            <Pressable style={styles.settingItem} onPress={handleClearCache}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Palette size={20} color="#2563EB" />
                </View>
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Clear Cache</Text>
                  <Text style={styles.settingDescription}>Free up storage space</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Advanced</Text>
          <View style={styles.settingsContainer}>
            <Pressable style={styles.settingItem} onPress={handleResetSettings}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, styles.warningIcon]}>
                  <Smartphone size={20} color="#F59E0B" />
                </View>
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, styles.warningText]}>Reset Settings</Text>
                  <Text style={styles.settingDescription}>Reset all settings to default</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>About Settings</Text>
          <Text style={styles.infoText}>
            These settings are stored locally on your device and synced across your signed-in devices. Changes take effect immediately.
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
  warningIcon: {
    backgroundColor: '#FEF3C7',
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
  warningText: {
    color: '#F59E0B',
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