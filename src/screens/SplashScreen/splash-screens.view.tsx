import React, { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, View } from 'react-native';
import { pushToPage } from '../../utils/navigation';
import pathnames from '../../utils/pathnames';

const SplashScreen: React.FC = () => {

  useEffect(() => {
    const timer = setTimeout(() => {
      pushToPage(pathnames.LIST_SCREEN);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/otomedia.png')} width={100} height={100} alt="otomedia" />
      <ActivityIndicator size="large" color="#6200ee" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#6200ee',
  },
});

export default SplashScreen;