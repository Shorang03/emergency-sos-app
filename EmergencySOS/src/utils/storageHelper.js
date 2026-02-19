import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@emergency_contacts';

export const saveContacts = async (contacts) => {
  try {
    // This converts the list of objects into a string for storage
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  } catch (e) {
    console.error("Failed to save", e);
  }
};

export const loadContacts = async () => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    // This converts the stored string back into objects (Name + Number)
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error("Failed to load", e);
    return [];
  }
};