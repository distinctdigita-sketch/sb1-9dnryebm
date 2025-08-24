import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import { Calendar, MapPin, Camera, DollarSign, Users } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import PaymentModal from '@/components/PaymentModal';

interface TicketType {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function CreateEventScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [venue, setVenue] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [showPaymentSetup, setShowPaymentSetup] = useState(false);
  const [ticketTypes, setTicketTypes] = useState<TicketType[]>([
    { id: '1', name: 'General', price: 0, quantity: 100 },
  ]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const addTicketType = () => {
    const newTicket: TicketType = {
      id: Math.random().toString(),
      name: 'VIP',
      price: 0,
      quantity: 50,
    };
    setTicketTypes([...ticketTypes, newTicket]);
  };

  const updateTicketType = (id: string, field: keyof TicketType, value: string | number) => {
    setTicketTypes(prev =>
      prev.map(ticket =>
        ticket.id === id ? { ...ticket, [field]: value } : ticket
      )
    );
  };

  const removeTicketType = (id: string) => {
    if (ticketTypes.length > 1) {
      setTicketTypes(prev => prev.filter(ticket => ticket.id !== id));
    }
  };

  const handleCreateEvent = () => {
    if (!title || !description || !venue || !date || !time) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert('Success', 'Event created successfully!', [
      { text: 'OK', onPress: () => {
        // Reset form
        setTitle('');
        setDescription('');
        setVenue('');
        setDate('');
        setTime('');
        setImage(null);
        setTicketTypes([{ id: '1', name: 'General', price: 0, quantity: 100 }]);
      }}
    ]);
  };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
        <Text style={styles.title}>Create Event</Text>
        <Text style={styles.subtitle}>Set up your event details</Text>
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          <Animated.View entering={FadeInDown.delay(200)} style={styles.section}>
            <Text style={styles.sectionTitle}>Event Details</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Event Title *</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter event title"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Description *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                placeholder="Describe your event"
                multiline
                numberOfLines={4}
              />
            </View>

            <Pressable style={styles.imageUpload} onPress={pickImage}>
              <Camera size={24} color="#9CA3AF" />
              <Text style={styles.imageUploadText}>
                {image ? 'Change Cover Image' : 'Add Cover Image'}
              </Text>
            </Pressable>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(300)} style={styles.section}>
            <Text style={styles.sectionTitle}>Date & Location</Text>
            
            <View style={styles.row}>
              <View style={[styles.inputContainer, { flex: 1 }]}>
                <Text style={styles.label}>Date *</Text>
                <View style={styles.inputWithIcon}>
                  <Calendar size={20} color="#9CA3AF" />
                  <TextInput
                    style={styles.inputField}
                    value={date}
                    onChangeText={setDate}
                    placeholder="YYYY-MM-DD"
                  />
                </View>
              </View>
              
              <View style={[styles.inputContainer, { flex: 1 }]}>
                <Text style={styles.label}>Time *</Text>
                <TextInput
                  style={styles.input}
                  value={time}
                  onChangeText={setTime}
                  placeholder="HH:MM"
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Venue *</Text>
              <View style={styles.inputWithIcon}>
                <MapPin size={20} color="#9CA3AF" />
                <TextInput
                  style={styles.inputField}
                  value={venue}
                  onChangeText={setVenue}
                  placeholder="Enter venue address"
                />
              </View>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(400)} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Ticket Types</Text>
              <Pressable style={styles.addButton} onPress={addTicketType}>
                <Text style={styles.addButtonText}>+ Add Type</Text>
              </Pressable>
            </View>

            {ticketTypes.map((ticket, index) => (
              <View key={ticket.id} style={styles.ticketTypeCard}>
                <View style={styles.ticketHeader}>
                  <Text style={styles.ticketLabel}>Ticket Type {index + 1}</Text>
                  {ticketTypes.length > 1 && (
                    <Pressable onPress={() => removeTicketType(ticket.id)}>
                      <Text style={styles.removeText}>Remove</Text>
                    </Pressable>
                  )}
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Name</Text>
                  <TextInput
                    style={styles.input}
                    value={ticket.name}
                    onChangeText={(value) => updateTicketType(ticket.id, 'name', value)}
                    placeholder="e.g., General, VIP, Early Bird"
                  />
                </View>

                <View style={styles.row}>
                  <View style={[styles.inputContainer, { flex: 1 }]}>
                    <Text style={styles.label}>Price (₦)</Text>
                    <View style={styles.inputWithIcon}>
                      <DollarSign size={20} color="#9CA3AF" />
                      <TextInput
                        style={styles.inputField}
                        value={ticket.price.toString()}
                        onChangeText={(value) => updateTicketType(ticket.id, 'price', parseInt(value) || 0)}
                        placeholder="0"
                        keyboardType="numeric"
                      />
                    </View>
                  </View>

                  <View style={[styles.inputContainer, { flex: 1 }]}>
                    <Text style={styles.label}>Quantity</Text>
                    <View style={styles.inputWithIcon}>
                      <Users size={20} color="#9CA3AF" />
                      <TextInput
                        style={styles.inputField}
                        value={ticket.quantity.toString()}
                        onChangeText={(value) => updateTicketType(ticket.id, 'quantity', parseInt(value) || 0)}
                        placeholder="100"
                        keyboardType="numeric"
                      />
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </Animated.View>

          <Animated.Pressable 
            entering={FadeInDown.delay(500)}
            style={styles.createButton} 
            onPress={handleCreateEvent}
          >
            <Text style={styles.createButtonText}>Create Event</Text>
          </Animated.Pressable>
        </View>
      </ScrollView>

      <PaymentModal
        visible={showPaymentSetup}
        onClose={() => setShowPaymentSetup(false)}
        onSuccess={(paymentId) => Alert.alert('Success', 'Payment setup completed')}
        amount={0}
        eventTitle="Payment Setup"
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
  form: {
    padding: 20,
    gap: 32,
  },
  section: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  inputField: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  imageUpload: {
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 32,
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F9FAFB',
  },
  imageUploadText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#6B7280',
  },
  addButton: {
    backgroundColor: '#EBF3FF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  ticketTypeCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 16,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketLabel: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#1E293B',
  },
  removeText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#EF4444',
  },
  createButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 32,
    marginHorizontal: 20,
    marginBottom: 40,
  },
  createButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
});