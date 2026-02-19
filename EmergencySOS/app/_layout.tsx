import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Built-in icons

export default function Layout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#FF3B30', // Red color for active tab
      headerShown: false               // Hide the top header for a cleaner look
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Contacts',
          tabBarIcon: ({ color }) => <Ionicons name="people" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}