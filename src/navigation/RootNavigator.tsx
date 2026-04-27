import React, { useRef, useState } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import SplashScreen from '../screens/SplashScreen';

export default function RootNavigator() {
  const { token } = useAuth();

  const [isReady, setIsReady] = useState(false);

  const opacity = useRef(new Animated.Value(1)).current;

  const handleFinish = () => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      setIsReady(true);
    });
  };

  return (
    <View style={styles.container}>
      <NavigationContainer>
        {token ? <AppStack /> : <AuthStack />}
      </NavigationContainer>

      {/* SPLASH OVERLAY */}
      {!isReady && (
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { opacity, zIndex: 10 },
          ]}
        >
          <SplashScreen onFinish={handleFinish} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});