import { View, Text, StyleSheet, Pressable, TextInput, Alert, Modal, ScrollView } from 'react-native';
import { useState } from 'react';
import { Mail, Phone, MessageCircle, Send, X, MapPin } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ContactModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function ContactModal({ visible, onClose }: ContactModalProps) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      value: 'support@planaa.com',
      description: 'Get help within 24 hours',
    },
    {
      icon: Phone,
      title: 'Phone Support',
      value: '+234 800 PLANAA',
      description: 'Mon-Fri, 9AM-6PM WAT',
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      value: 'Available in app',
      description: 'Instant support during business hours',
    },
    {
      icon: MapPin,
      title: 'Office Address',
      value: 'Lagos, Nigeria',
      description: 'Victoria Island, Lagos State',
    },
  ];

  const handleSendMessage = async () => {
    if (!subject || !message || !email) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsSending(true);
    try {
      // Simulate sending message
      await new Promise(resolve => setTimeout(resolve, 2000));
      Alert.alert('Message Sent', 'Thank you for contacting us! We\'ll get back to you soon.');
      setSubject('');
      setMessage('');
      setEmail('');
      onClose();
    } catch (error) {
      Alert.alert('Error', 'Failed to send message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <LinearGradient colors={['#F8FAFC', '#FFFFFF']} style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Contact Us</Text>
          <Pressable style={styles.closeButton} onPress={onClose}>
            <X size={24} color="#6B7280" />
          </Pressable>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.description}>
            We're here to help! Reach out to us through any of the methods below or send us a message.
          </Text>

          <View style={styles.contactMethods}>
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <View key={index} style={styles.contactMethod}>
                  <View style={styles.methodIcon}>
                    <IconComponent size={24} color="#2563EB" />
                  </View>
                  <View style={styles.methodContent}>
                    <Text style={styles.methodTitle}>{method.title}</Text>
                    <Text style={styles.methodValue}>{method.value}</Text>
                    <Text style={styles.methodDescription}>{method.description}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          <View style={styles.messageForm}>
            <Text style={styles.formTitle}>Send us a Message</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Your Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="your.email@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Subject</Text>
              <TextInput
                style={styles.input}
                value={subject}
                onChangeText={setSubject}
                placeholder="How can we help you?"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Message</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={message}
                onChangeText={setMessage}
                placeholder="Tell us more about your question or issue..."
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>

            <Pressable 
              style={[styles.sendButton, isSending && styles.sendButtonDisabled]}
              onPress={handleSendMessage}
              disabled={isSending}
            >
              <LinearGradient
                colors={['#2563EB', '#1E40AF']}
                style={styles.sendButtonGradient}
              >
                <Send size={20} color="#FFFFFF" />
                <Text style={styles.sendButtonText}>
                  {isSending ? 'Sending...' : 'Send Message'}
                </Text>
              </LinearGradient>
            </Pressable>
          </View>

          <View style={styles.faqSection}>
            <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
            <View style={styles.faqItem}>
              <Text style={styles.faqQuestion}>How do I create an event?</Text>
              <Text style={styles.faqAnswer}>Switch to organizer mode in your profile, then tap the "Create" tab to set up your event.</Text>
            </View>
            <View style={styles.faqItem}>
              <Text style={styles.faqQuestion}>How do I get my ticket refund?</Text>
              <Text style={styles.faqAnswer}>Contact the event organizer directly or reach out to our support team for assistance.</Text>
            </View>
            <View style={styles.faqItem}>
              <Text style={styles.faqQuestion}>Can I transfer my ticket to someone else?</Text>
              <Text style={styles.faqAnswer}>Yes, you can transfer tickets through the ticket details page in your "My Tickets" section.</Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    textAlign: 'center',
  },
  contactMethods: {
    gap: 16,
    marginBottom: 32,
  },
  contactMethod: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    gap: 16,
  },
  methodIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#EBF3FF',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodContent: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  methodValue: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
    marginBottom: 4,
  },
  methodDescription: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  messageForm: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  formTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    backgroundColor: '#F9FAFB',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  sendButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
  },
  sendButtonDisabled: {
    opacity: 0.6,
  },
  sendButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  sendButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  faqSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  faqTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 16,
  },
  faqItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  faqQuestion: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    lineHeight: 18,
  },
});