import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from './styles';

type Pack = {
  id: string;
  patientName: string;
  schedule: string;
  meds: string[];
  image?: string;
};

export default function MyPacksScreen() {
  const router = useRouter();
  const [packs, setPacks] = useState<Pack[]>([]);

  useEffect(() => {
    const load = async () => {
      const s = await AsyncStorage.getItem('packs');
      if (s) setPacks(JSON.parse(s));
    };
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Packs</Text>
      <FlatList
        data={packs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={{ fontWeight: 'bold' }}>{item.patientName}</Text>
            <Text>Schedule: {item.schedule}</Text>
            <Text>Medicines: {item.meds.join(', ')}</Text>
          </View>
        )}
      />
    </View>
  );
}
