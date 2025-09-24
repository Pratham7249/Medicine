import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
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

type UploadScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Upload'>;

interface Props {
  navigation: UploadScreenNavigationProp;
}

export default function UploadScreen({ navigation }: Props) {
  const [image, setImage] = useState<string | null>(null);
  const [patientName, setPatientName] = useState('');
  const [schedule, setSchedule] = useState('Morning');
  const [meds, setMeds] = useState('');

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.6,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const createPack = async () => {
    if (!meds || !patientName) {
      Alert.alert('Please enter patient name and meds');
      return;
    }
    const pack: Pack = {
      id: Date.now().toString(),
      patientName,
      schedule,
      meds: meds.split(',').map(m => m.trim()),
      image: image || undefined,
    };
    const s = await AsyncStorage.getItem('packs');
    const arr = s ? JSON.parse(s) : [];
    arr.push(pack);
    await AsyncStorage.setItem('packs', JSON.stringify(arr));
    Alert.alert('Pack created (simulated)');
    navigation.navigate('Dashboard');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Prescription</Text>
      <TouchableOpacity style={styles.smallBtn} onPress={pickImage}>
        <Text>{image ? 'Change Image' : 'Pick Image'}</Text>
      </TouchableOpacity>
      {image ? <Image source={{ uri: image }} style={{ width: 160, height: 120, marginVertical: 8 }} /> : null}
      <TextInput
        placeholder="Patient name"
        value={patientName}
        onChangeText={setPatientName}
        style={styles.input}
      />
      <TextInput
        placeholder="Medicines (comma separated)"
        value={meds}
        onChangeText={setMeds}
        style={styles.input}
      />
      <TouchableOpacity style={styles.btn} onPress={createPack}>
        <Text style={styles.btnText}>Create Pack</Text>
      </TouchableOpacity>
    </View>
  );
}
