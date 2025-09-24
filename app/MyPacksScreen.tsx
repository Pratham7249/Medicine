import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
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

type MyPacksScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MyPacks'>;

interface Props {
  navigation: MyPacksScreenNavigationProp;
}

export default function MyPacksScreen({ navigation }: Props) {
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
