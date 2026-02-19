import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, FlatList, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import * as SMS from 'expo-sms';
import { saveContacts, loadContacts } from '../utils/storageHelper';

export default function SettingsScreen() {
  const [name, setName] = useState(''); // New state for Nickname
  const [number, setNumber] = useState('');
  const [contactList, setContactList] = useState([]);

  useEffect(() => {
    (async () => {
      const saved = await loadContacts();
      setContactList(saved);
    })();
  }, []);

  const addContact = async () => {
    if (!name || number.length < 10) {
      Alert.alert("Error", "Please enter both a name and a valid number.");
      return;
    }
    // Save as an object
    const newContact = { name: name, number: number };
    const updatedList = [...contactList, newContact];
    
    setContactList(updatedList);
    await saveContacts(updatedList);
    
    // Clear inputs
    setName('');
    setNumber('');
  };

  const makeCall = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const sendDirectSMS = async (phoneNumber) => {
    const isAvailable = await SMS.isAvailableAsync();
    if (isAvailable) {
      await SMS.sendSMSAsync([phoneNumber], "SOS App Check-in!");
    }
  };

  const deleteContact = async (index) => {
    const updatedList = contactList.filter((_, i) => i !== index);
    setContactList(updatedList);
    await saveContacts(updatedList);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emergency Contacts</Text>
      
      <View style={styles.form}>
        <TextInput 
          style={styles.input}
          placeholder="Nickname (e.g. Mom)"
          value={name}
          onChangeText={setName}
        />
        <TextInput 
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={number}
          onChangeText={setNumber}
        />
        <TouchableOpacity style={styles.addButton} onPress={addContact}>
          <Text style={styles.addButtonText}>Add Contact</Text>
        </TouchableOpacity>
      </View>

      <FlatList 
        data={contactList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.contactItem}>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactNumber}>{item.number}</Text>
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity onPress={() => sendDirectSMS(item.number)} style={styles.iconButton}>
                <Ionicons name="chatbubble-ellipses-outline" size={24} color="#007AFF" /> 
              </TouchableOpacity>

              <TouchableOpacity onPress={() => makeCall(item.number)} style={styles.iconButton}>
                <Ionicons name="call" size={24} color="#34C759" /> 
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteContact(index)} style={styles.iconButton}>
                <Ionicons name="trash-outline" size={24} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  form: { marginBottom: 30 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 10, marginBottom: 10, fontSize: 16 },
  addButton: { backgroundColor: '#000', padding: 15, borderRadius: 10, alignItems: 'center' },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  contactItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  contactNumber: { fontSize: 14, color: '#666', marginTop: 2 },
  actionButtons: { flexDirection: 'row' },
  iconButton: { marginLeft: 12, padding: 5 }
});