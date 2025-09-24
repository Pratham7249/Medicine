import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

import styles from './styles';

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login / Register</Text>
      <TextInput
        placeholder="Mobile number"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        style={styles.input}
      />
      <TouchableOpacity style={styles.btn} onPress={() => router.replace('/dashboard')}>
        <Text style={styles.btnText}>Continue (OTP simulated)</Text>
      </TouchableOpacity>
    </View>
  );
}
