import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  // The Stack navigator defines all your screens
  // NO <NavigationContainer> here!
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" />
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="upload" options={{ title: 'Upload Prescription' }} />
        <Stack.Screen name="my-packs" options={{ title: 'My Packs' }} />
      </Stack>
    </>
  );
}
