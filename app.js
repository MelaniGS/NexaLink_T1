import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { HomeScreen } from './src/Screen/HomeScreen';
import { ProfileScreen, EditProfileScreen } from './src/Screen/ProfileScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        {currentScreen === 'home' && <HomeScreen onNavigate={setCurrentScreen} />}
        {currentScreen === 'profile' && <ProfileScreen onNavigate={setCurrentScreen} />}
        {currentScreen === 'edit' && <EditProfileScreen onNavigate={setCurrentScreen} />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08080f',
  },
  content: {
    flex: 1,
  }
});
