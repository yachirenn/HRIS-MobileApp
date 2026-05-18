import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';

type Props = {
  title?: string;
  description?: string;
};

export default function ComingSoon({
  title = 'Segera Hadir',
  description = 'Fitur ini sedang dalam pengembangan dan akan tersedia pada update berikutnya.',
}: Props) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#199E76', '#AED63B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.iconContainer}
      >
        <Ionicons
          name="construct-outline"
          size={42}
          color="#fff"
        />
      </LinearGradient>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.description}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    paddingHorizontal: 30,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#454652',

    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    color: '#6C7278',
    textAlign: 'center',
    lineHeight: 22,
  },
});