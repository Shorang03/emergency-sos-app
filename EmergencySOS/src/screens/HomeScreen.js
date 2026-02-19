import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text, Alert, Linking, SafeAreaView, ImageBackground, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { loadContacts } from '../utils/storageHelper';
import { sendSOS } from '../services/EmergencyService';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  
  // --- Functional Logic (Same as before) ---
  const handleSOSPress = async () => {
    const savedContacts = await loadContacts();
    await sendSOS(savedContacts);
  };

  const callEmergencyService = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  const callPersonalContact = async () => {
    const saved = await loadContacts();
    if (saved && saved.length > 0) {
      Linking.openURL(`tel:${saved[0].number}`);
    } else {
      Alert.alert("No Contacts", "Please add a contact in Settings first!");
    }
  };

  return (
    // Replace the URI below with your local require('./assets/city-view.jpg') later
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1000&auto=format&fit=crop' }} 
      style={styles.backgroundImage}
    >
      {/* White overlay to make background subtle and text readable */}
      <View style={styles.overlay} />
      
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.titleText}>V-ALERT</Text>
            <Text style={styles.subtitleText}>Your safety, our priority.</Text>
          </View>

          {/* CENTER SOS BUTTON */}
          <View style={styles.centerContainer}>
            <TouchableOpacity 
              style={styles.sosOuterRing} 
              onPress={handleSOSPress}
              activeOpacity={0.8}
            >
              <View style={styles.sosButton}>
                <Text style={styles.sosText}>SOS</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* BOTTOM BUTTONS */}
          <View style={styles.bottomContainer}>
            <View style={styles.buttonRow}>
              {/* Call 911 Button */}
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: '#D32F2F' }]} 
                onPress={() => callEmergencyService('911')}
                activeOpacity={0.8}
              >
                <Ionicons name="call" size={24} color="white" style={{marginRight: 10}} />
                <Text style={styles.actionButtonText}>Call 911</Text>
              </TouchableOpacity>

              {/* Call Contact Button */}
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: '#1976D2' }]} 
                onPress={callPersonalContact}
                activeOpacity={0.8}
              >
                <Ionicons name="person" size={24} color="white" style={{marginRight: 10}} />
                <Text style={styles.actionButtonText}>Call Contact</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.85)', // High opacity white overlay for the clean look
  },
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: 'space-between', // Distributes space between header, center, bottom
    paddingBottom: 40, // Extra padding at bottom
  },
  
  // Header Styles
  header: {
    marginTop: 60,
    alignItems: 'center',
  },
  titleText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#212121',
    letterSpacing: 1,
  },
  subtitleText: {
    fontSize: 16,
    color: '#545454',
    marginTop: 5,
  },

  // SOS Button Styles
  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1, // Takes up available center space
  },
  sosOuterRing: {
    width: width * 0.55, // Responsive width relative to screen size
    height: width * 0.55,
    borderRadius: (width * 0.55) / 2,
    backgroundColor: 'rgba(211, 47, 47, 0.1)', // Very subtle red outer ring
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosButton: {
    width: width * 0.45,
    height: width * 0.45,
    borderRadius: (width * 0.45) / 2,
    backgroundColor: '#D32F2F', // Deep red color
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#D32F2F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  sosText: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
  },

  // Bottom Button Styles
  bottomContainer: {
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '47%', // Slightly less than half width to leave space in middle
    paddingVertical: 16,
    borderRadius: 30, // High border radius for rounded look
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});