import * as SMS from 'expo-sms';
import * as Location from 'expo-location';
import { Alert } from 'react-native';

export const sendSOS = async (contacts) => {
  try {
    if (!contacts || contacts.length === 0) {
      Alert.alert("Error", "No contacts to message.");
      return;
    }

    // Convert objects to just numbers
    const phoneNumbers = contacts.map(c => c.number);

    // Get permissions
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission Denied", "We need location access to send your coordinates.");
      return;
    }

    // Get location
    let location = await Location.getCurrentPositionAsync({});
    const mapUrl = `https://www.google.com/maps?q=${location.coords.latitude},${location.coords.longitude}`;

    // Send SMS
    const isAvailable = await SMS.isAvailableAsync();
    if (isAvailable) {
      await SMS.sendSMSAsync(
        phoneNumbers,
        `EMERGENCY SOS! I need help. My current location is: ${mapUrl}`
      );
    } else {
      Alert.alert("Error", "SMS service is not available.");
    }
  } catch (error) {
    Alert.alert("SOS Error", error.message);
  }
};