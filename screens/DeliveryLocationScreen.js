import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DeliveryLocationScreen = () => {
  const [address, setAddress] = useState('');
  const [selectedAddress, setSelectedAddress] = useState(null);
  const navigation = useNavigation();

  const predefinedAddresses = [
    { id: '1', label: 'Home', address: '123 Main St, City, State 12345' },
    { id: '2', label: 'Work', address: '456 Office Rd, City, State 67890' },
    { id: '3', label: 'Apartment', address: '789 Apt Complex, City, State 11223' },
  ];

  const handleConfirm = () => {
    const finalAddress = selectedAddress || address;
    if (finalAddress) {
      navigation.navigate('OrderSummary', { address: finalAddress });
    } else {
      alert('Please enter or select an address');
    }
  };

  const renderAddressItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.addressItem,
        selectedAddress === item.address && styles.selectedAddressItem,
      ]}
      onPress={() => setSelectedAddress(item.address)}
    >
      <Text style={styles.addressLabel}>{item.label}</Text>
      <Text style={styles.addressText}>{item.address}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Choose Your Delivery Location</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Please enter address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your address (e.g., 123 Main St, City)"
          placeholderTextColor="#888"
          value={address}
          onChangeText={setAddress}
          onFocus={() => setSelectedAddress(null)} 
        />
      </View>

      
      <View style={styles.addressListContainer}>
        <Text style={styles.sectionTitle}>Or select a saved address:</Text>
        <FlatList
          data={predefinedAddresses}
          renderItem={renderAddressItem}
          keyExtractor={(item) => item.id}
          style={styles.addressList}
        />
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmButtonText}>Confirm Location</Text>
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
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addressListContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  addressList: {
    flexGrow: 0,
  },
  addressItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedAddressItem: {
    borderColor: '#007bff',
    borderWidth: 2,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  addressText: {
    fontSize: 14,
    color: '#666',
  },
  confirmButton: {
    backgroundColor: '#007bff',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DeliveryLocationScreen;