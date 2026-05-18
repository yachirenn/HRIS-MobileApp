import React, { useRef, useState } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import SplashScreen from '../screens/SplashScreen';
import { navigationRef } from './navigationRef';

export default function RootNavigator() {
  const { token } = useAuth();

  const [isReady, setIsReady] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<string>('Home');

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
      <NavigationContainer
        ref={navigationRef}
        onReady={() => {
          const route = navigationRef.getCurrentRoute();
          setCurrentRoute(route?.name || 'Home');
        }}
        onStateChange={() => {
          const route = navigationRef.getCurrentRoute();
          setCurrentRoute(route?.name || 'Home');
        }}
      >
        {token ? (
          <AppStack currentRoute={currentRoute} />
        ) : (
          <AuthStack />
        )}
      </NavigationContainer>

      {/* SPLASH */}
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