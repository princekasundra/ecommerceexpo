import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const OrderStatusScreen = () => {
  const [status, setStatus] = useState('Pending');
  const navigation = useNavigation();

  useEffect(() => {
    const timer1 = setTimeout(() => setStatus('En Route'), 3000);
    const timer2 = setTimeout(() => setStatus('Delivered'), 6000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const statusSteps = [
    { label: 'Pending', completed: status === 'Pending' || status === 'En Route' || status === 'Delivered' },
    { label: 'En Route', completed: status === 'En Route' || status === 'Delivered' },
    { label: 'Delivered', completed: status === 'Delivered' },
  ];

  const renderStatusStep = ({ label, completed }, index) => (
    <View style={styles.statusStep} key={index}>
      <View style={[styles.statusDot, completed && styles.completedDot]} />
      <Text style={[styles.statusLabel, completed && styles.completedLabel]}>
        {label}
      </Text>
      {index < statusSteps.length - 1 && (
        <View style={[styles.statusLine, completed && styles.completedLine]} />
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Order Status</Text>
      </View>
      <View style={styles.statusCard}>
        <Text style={styles.sectionTitle}>Current Status: {status}</Text>
        <View style={styles.statusContainer}>
          {statusSteps.map(renderStatusStep)}
        </View>
      </View>
      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Order Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Order ID:</Text>
          <Text style={styles.detailValue}>#12345</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Placed On:</Text>
          <Text style={styles.detailValue}>October 1, 2025</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Estimated Delivery:</Text>
          <Text style={styles.detailValue}>October 2, 2025</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', 
    padding: 20,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  statusCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  statusStep: {
    alignItems: 'center',
    flex: 1,
  },
  statusDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ddd',
    marginBottom: 5,
  },
  completedDot: {
    backgroundColor: '#007bff',
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
  },
  completedLabel: {
    color: '#007bff',
    fontWeight: 'bold',
  },
  statusLine: {
    position: 'absolute',
    top: 10,
    left: '50%',
    width: '100%',
    height: 2,
    backgroundColor: '#ddd',
    zIndex: -1,
  },
  completedLine: {
    backgroundColor: '#007bff',
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  detailValue: {
    fontSize: 14,
    color: '#666',
  },
  backButton: {
    backgroundColor: '#007bff',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OrderStatusScreen;