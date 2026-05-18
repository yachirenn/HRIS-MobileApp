import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Ionicons from '@react-native-vector-icons/ionicons';

import AppHeader from '../../components/AppHeader';

export default function HelpCenterScreen() {
  const helpMenus = [
    {
      title: 'Akun & Login',
      description:
        'Informasi terkait login, reset password, dan pengaturan akun pengguna.',
    },

    {
      title: 'Absensi',
      description:
        'Panduan penggunaan fitur absensi serta solusi jika terjadi kendala saat melakukan absensi.',
    },

    {
      title: 'Pengumpulan Tugas',
      description:
        'Informasi mengenai proses pengumpulan tugas pada sistem.',
    },

    {
      title: 'Sertifikat',
      description:
        'Panduan terkait penerbitan dan pengelolaan sertifikat.',
    },

    {
      title: 'Keamanan Akun',
      description:
        'Informasi mengenai keamanan akun, verifikasi biometrik, dan perlindungan data pengguna.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Pusat Bantuan" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* HELP SECTION */}
        <Text style={styles.sectionTitle}>
          Bantuan yang Tersedia
        </Text>

        <View style={styles.card}>
          {helpMenus.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.7}
              style={[
                styles.menuItem,

                index !==
                  helpMenus.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor:
                    '#F3F4F6',
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.menuTitle}>
                  {item.title}
                </Text>

                <Text
                  style={
                    styles.menuDescription
                  }
                >
                  {item.description}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* CONTACT SECTION */}
        <Text
          style={[
            styles.sectionTitle,
            { marginTop: 22 },
          ]}
        >
          Bantuan Lebih Lanjut
        </Text>

        <View style={styles.contactCard}>
          <Text style={styles.contactText}>
            Jika Anda tidak menemukan solusi
            yang dibutuhkan, silakan hubungi
            tim dukungan.
          </Text>

          <View style={styles.contactItem}>
            <Ionicons
              name="mail-outline"
              size={18}
              color="#199E76"
            />

            <Text style={styles.contactValue}>
              help.support@gmail.com
            </Text>
          </View>

          <View style={styles.contactItem}>
            <Ionicons
              name="call-outline"
              size={18}
              color="#199E76"
            />

            <Text style={styles.contactValue}>
              (0823) 2173 2131
            </Text>
          </View>

          <View style={styles.contactItem}>
            <Ionicons
              name="time-outline"
              size={18}
              color="#199E76"
            />

            <Text style={styles.contactValue}>
              Senin – Jumat, 08.00 – 17.00 WIB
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

  sectionTitle: {
    marginBottom: 10,

    fontSize: 12,
    fontWeight: '500',

    color: '#6C7278',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',

    padding: 18,
  },

  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#454652',
  },

  menuDescription: {
    marginTop: 2,

    fontSize: 12,
    lineHeight: 16,

    color: '#6B7280',
  },

  contactCard: {
    backgroundColor: '#fff',
    borderRadius: 20,

    padding: 18,
  },

  contactText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#6B7280',
  },

  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 18,
  },

  contactValue: {
    marginLeft: 10,

    fontSize: 14,
    color: '#374151',
  },
});