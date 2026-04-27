import React, { useEffect, useRef } from 'react';
import {
  View,
  Animated,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Images } from '../../assets/assets';

const { height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }: { onFinish?: () => void }) {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  const topTranslate = useRef(new Animated.Value(-height)).current;
  const bottomTranslate = useRef(new Animated.Value(height)).current;

  const exit = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(topTranslate, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(bottomTranslate, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        Animated.timing(exit, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start(() => {
          onFinish?.();
        });
      }, 800);
    });
  }, []);

  return (
    <Animated.View style={{ flex: 1, opacity: exit }}>
      <LinearGradient
        colors={['#64BA59', '#AED63B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        {/* TOP */}
        <Animated.Image
          source={Images.splashTop}
          style={[
            styles.absoluteImage,
            styles.topImage,
            { transform: [{ translateY: topTranslate }] },
          ]}
          resizeMode="cover"
        />

        {/* BOTTOM */}
        <Animated.Image
          source={Images.splashBottom}
          style={[
            styles.absoluteImage,
            styles.bottomImage,
            { transform: [{ translateY: bottomTranslate }] },
          ]}
          resizeMode="cover"
        />

        {/* CENTER */}
        <Animated.View
          style={{
            opacity: fade,
            transform: [{ scale }],
          }}
        >
          <Image
            source={Images.splashCenter}
            style={styles.centerImage}
            resizeMode="contain"
          />
        </Animated.View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerImage: {
    width: 180,
    height: 180,
  },
  absoluteImage: {
    position: 'absolute',
    width: '100%',
  },
  topImage: {
    top: 0,
  },
  bottomImage: {
    bottom: 0,
  },
});