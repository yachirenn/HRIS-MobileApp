import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Switch,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Ionicons from '@react-native-vector-icons/ionicons';

import AppHeader from '../../components/AppHeader';

export default function BiometricScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Verifikasi Biometrik" />

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.item}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>
                Verifikasi Biometrik
              </Text>

              <Text
                style={styles.description}
              >
                Gunakan sidik jari atau
                pengenalan wajah untuk login
                dengan aman.
              </Text>
            </View>

            <Switch
              value={false}
              disabled
              trackColor={{
                false: '#E5E7EB',
                true: '#A7F3D0',
              }}
              thumbColor="#9CA3AF"
            />
          </View>

          {/* NOTE */}
          <View style={styles.noteContainer}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color="#F59E0B"
            />

            <Text style={styles.noteText}>
              Fitur biometrik belum tersedia
              untuk saat ini dan akan hadir di
              update berikutnya.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },

  content: {
    padding: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  textContainer: {
    flex: 1,
    paddingRight: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },

  description: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 18,
    color: '#6B7280',
  },

  noteContainer: {
    marginTop: 18,

    flexDirection: 'row',
    alignItems: 'flex-start',

    backgroundColor: '#FEF3C7',

    padding: 12,

    borderRadius: 12,
  },

  noteText: {
    flex: 1,

    marginLeft: 8,

    fontSize: 12,
    lineHeight: 18,

    color: '#92400E',
  },
});