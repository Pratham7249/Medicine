import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from './styles';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Dashboard: undefined;
  Upload: undefined;
  MyPacks: undefined;
};

type Pack = {
  id: string;
  patientName: string;
  schedule: string;
  meds: string[];
  image?: string;
};

type DashboardScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;

interface Props {
  navigation: DashboardScreenNavigationProp;
}

export default function DashboardScreen({ navigation }: Props) {
  const [packs, setPacks] = useState<Pack[]>([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      const load = async () => {
        const s = await AsyncStorage.getItem('packs');
        if (s) setPacks(JSON.parse(s));
      };
      load();
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Packs Today</Text>
      {packs.length === 0 ? (
        <Text style={{ marginVertical: 12 }}>No packs yet. Upload prescription to create.</Text>
      ) : (
        <FlatList
          data={packs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={{ fontWeight: 'bold' }}>{item.patientName || 'Patient'}</Text>
              <Text>{item.schedule}</Text>
              <Text>{item.meds.join(', ')}</Text>
            </View>
          )}
        />
      )}
      <View style={{ height: 12 }} />
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Upload')}>
        <Text style={styles.btnText}>Upload Prescription</Text>
      </TouchableOpacity>
      <View style={{ height: 8 }} />
      <TouchableOpacity style={styles.btnAlt} onPress={() => navigation.navigate('MyPacks')}>
        <Text style={styles.btnAltText}>My Packs (All)</Text>
      </TouchableOpacity>
    </View>
  );
}
