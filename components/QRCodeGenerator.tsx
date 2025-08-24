import { View, Text, StyleSheet, Pressable } from 'react-native';
import { QrCode, Download, Share } from 'lucide-react-native';

interface QRCodeGeneratorProps {
  data: string;
  title?: string;
  subtitle?: string;
}

export default function QRCodeGenerator({ data, title, subtitle }: QRCodeGeneratorProps) {
  const handleDownload = () => {
    // Implementation for downloading QR code
    console.log('Download QR code:', data);
  };

  const handleShare = () => {
    // Implementation for sharing QR code
    console.log('Share QR code:', data);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {title && <Text style={styles.title}>{title}</Text>}
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      <View style={styles.qrContainer}>
        {/* Placeholder for actual QR code - replace with QR code library */}
        <View style={styles.qrPlaceholder}>
          <QrCode size={120} color="#2563EB" />
          <Text style={styles.qrText}>QR Code</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.actionButton} onPress={handleDownload}>
          <Download size={20} color="#6B7280" />
          <Text style={styles.actionText}>Download</Text>
        </Pressable>
        
        <Pressable style={styles.actionButton} onPress={handleShare}>
          <Share size={20} color="#6B7280" />
          <Text style={styles.actionText}>Share</Text>
        </Pressable>
      </View>

      <Text style={styles.dataText}>Data: {data}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
  qrContainer: {
    padding: 20,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    marginBottom: 24,
  },
  qrPlaceholder: {
    alignItems: 'center',
    gap: 12,
  },
  qrText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#6B7280',
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },
  actionText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#6B7280',
  },
  dataText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
    textAlign: 'center',
  },
});