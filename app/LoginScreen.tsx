import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import styles from './styles';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Dashboard: undefined;
  Upload: undefined;
  MyPacks: undefined;
};

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

export default function LoginScreen({ navigation }: Props) {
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
      <TouchableOpacity style={styles.btn} onPress={() => navigation.replace('Dashboard')}>
        <Text style={styles.btnText}>Continue (OTP simulated)</Text>
      </TouchableOpacity>
    </View>
  );
}
