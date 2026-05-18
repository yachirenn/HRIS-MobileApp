import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import AppHeader from '../../components/AppHeader';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Tentang Kami" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* CONTENT CARD */}
        <View style={styles.card}>
          <Text style={styles.description}>
            Sistem ini dikembangkan untuk
            mendukung digitalisasi layanan dan
            meningkatkan efisiensi dalam
            pengelolaan aktivitas pengguna.
            Kami berkomitmen untuk menyediakan
            platform yang aman, mudah
            digunakan, dan andal. Tujuan kami:
          </Text>

          <View style={styles.listContainer}>
            <Text style={styles.listItem}>
              1. Mempermudah pengelolaan
              aktivitas pengguna
            </Text>

            <Text style={styles.listItem}>
              2. Meningkatkan efisiensi proses
              administrasi
            </Text>

            <Text style={styles.listItem}>
              3. Mendukung transparansi dan
              akuntabilitas
            </Text>

            <Text style={styles.listItem}>
              4. Menyediakan layanan digital
              yang terintegrasi
            </Text>
          </View>

          <Text style={styles.description}>
            Kami terus melakukan pengembangan
            dan peningkatan sistem untuk
            memberikan pengalaman terbaik bagi
            pengguna serta menjaga keamanan
            data dan informasi.
          </Text>
        </View>

        {/* APP INFO */}
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>
              Versi Aplikasi
            </Text>

            <Text style={styles.infoValue}>
              1.0.0
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>
              Terakhir Diperbarui
            </Text>

            <Text style={styles.infoValue}>
              17/04/2026
            </Text>
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
  },

  description: {
    fontSize: 13,
    lineHeight: 22,
    color: '#6B7280',
  },

  listContainer: {
    marginVertical: 18,
  },

  listItem: {
    fontSize: 13,
    lineHeight: 24,
    color: '#6B7280',
  },

  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',

    marginTop: 20,
  },

  infoItem: {
    alignItems: 'center',
    marginHorizontal: 20,
  },

  infoLabel: {
    fontSize: 10,
    color: '#6C7278',
  },

  infoValue: {
    marginTop: 4,

    fontSize: 10,
    fontWeight: '400',

    color: '#B7B7B7',
  },
});