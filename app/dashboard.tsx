import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from './styles';

type Pack = {
  id: string;
  patientName: string;
  schedule: string;
  meds: string[];
  image?: string;
};

export default function DashboardScreen() {
  const router = useRouter();
  const [packs, setPacks] = useState<Pack[]>([]);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const s = await AsyncStorage.getItem('packs');
        if (s) setPacks(JSON.parse(s));
      };
      load();
    }, [])
  );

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
      <TouchableOpacity style={styles.btn} onPress={() => router.push('/upload')}>
        <Text style={styles.btnText}>Upload Prescription</Text>
      </TouchableOpacity>
      <View style={{ height: 8 }} />
      <TouchableOpacity style={styles.btnAlt} onPress={() => router.push('/my-packs')}>
        <Text style={styles.btnAltText}>My Packs (All)</Text>
      </TouchableOpacity>
    </View>
  );
}
