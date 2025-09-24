import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

import styles from './styles';

export default function HomeScreen() {
  const router = useRouter(); // Use the router hook

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pre-Sorted Medicine App</Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.push('/login')}>
        <Text style={styles.btnText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
