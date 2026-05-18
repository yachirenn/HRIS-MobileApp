import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Ionicons from '@react-native-vector-icons/ionicons';

import AppHeader from '../../components/AppHeader';

export default function SignatureScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Tanda Tangan Digital" />

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconWrapper}>
            <Ionicons
              name="brush-outline"
              size={42}
              color="#199E76"
            />
          </View>

          <Text style={styles.title}>
            Fitur Belum Tersedia
          </Text>

          <Text style={styles.description}>
            Tanda tangan digital saat ini
            masih dalam tahap pengembangan
            dan akan tersedia pada update
            aplikasi selanjutnya.
          </Text>

          <View style={styles.noteBox}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color="#199E76"
            />

            <Text style={styles.noteText}>
              Nantinya Anda dapat membuat
              dan menyimpan tanda tangan
              digital untuk digunakan pada
              dokumen elektronik.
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
    padding: 24,
    alignItems: 'center',
  },

  iconWrapper: {
    width: 84,
    height: 84,
    borderRadius: 42,

    backgroundColor: 'rgba(25,158,118,0.08)',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 18,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#454652',

    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    lineHeight: 24,
    color: '#6B7280',

    textAlign: 'center',
  },

  noteBox: {
    marginTop: 24,

    width: '100%',

    flexDirection: 'row',
    alignItems: 'flex-start',

    backgroundColor: 'rgba(25,158,118,0.08)',

    borderRadius: 14,

    padding: 14,
  },

  noteText: {
    flex: 1,

    marginLeft: 10,

    fontSize: 13,
    lineHeight: 20,

    color: '#199E76',
  },
});