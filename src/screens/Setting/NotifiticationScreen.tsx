import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Switch,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import AppHeader from '../../components/AppHeader';

import {
  getNotificationSettings,
  updateNotificationSettings,
} from '../../api/profile';

export default function NotificationScreen() {
  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [attendance, setAttendance] =
    useState(false);

  const [fraudAlerts, setFraudAlerts] =
    useState(false);

  const [certificateUpdates, setCertificateUpdates] =
    useState(false);

  useEffect(() => {
    fetchNotificationSettings();
  }, []);

  const fetchNotificationSettings =
    async () => {
      setLoading(true);

      const res =
        await getNotificationSettings();

      if (res.success && res.data) {
        setAttendance(
          res.data.attendance_reminders
        );

        setFraudAlerts(
          res.data.fraud_alerts
        );

        setCertificateUpdates(
          res.data.certificate_updates
        );
      }

      setLoading(false);
    };

  const handleUpdate = async (
    key:
      | 'attendance'
      | 'fraud'
      | 'certificate',
    value: boolean
  ) => {
    if (key === 'attendance') {
      setAttendance(value);
    }

    if (key === 'fraud') {
      setFraudAlerts(value);
    }

    if (key === 'certificate') {
      setCertificateUpdates(value);
    }

    setSaving(true);

    await updateNotificationSettings({
      attendance_reminders:
        key === 'attendance'
          ? value
          : attendance,

      fraud_alerts:
        key === 'fraud'
          ? value
          : fraudAlerts,

      certificate_updates:
        key === 'certificate'
          ? value
          : certificateUpdates,
    });

    setSaving(false);
  };

  const menus = [
    {
      title: 'Absensi',
      description:
        'Terima notifikasi terkait aktivitas absensi seperti pengingat clock-in dan clock-out.',
      value: attendance,
      onChange: (value: boolean) =>
        handleUpdate(
          'attendance',
          value
        ),
    },

    // TODO API BELUM ADA
    /*
    {
      title: 'Pengumuman',
      description:
        'Terima notifikasi mengenai informasi terbaru, pemberitahuan penting, dan pengumuman dari instansi.',
      value: false,
      onChange: () => {},
    },
    */

    // TODO API BELUM ADA
    /*
    {
      title: 'Persetujuan',
      description:
        'Terima notifikasi saat terdapat permintaan persetujuan atau ketika status pengajuan tugas Anda diperbarui.',
      value: true,
      onChange: () => {},
    },
    */

    {
      title: 'Sertifikat',
      description:
        'Terima notifikasi terkait penerbitan atau pembaruan sertifikat Anda.',
      value: certificateUpdates,
      onChange: (value: boolean) =>
        handleUpdate(
          'certificate',
          value
        ),
    },

    {
      title: 'Keamanan',
      description:
        'Terima notifikasi terkait aktivitas keamanan akun seperti login dari perangkat baru atau perubahan data akun.',
      value: fraudAlerts,
      onChange: (value: boolean) =>
        handleUpdate(
          'fraud',
          value
        ),
    },
  ];

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader title="Notifikasi" />

        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color="#199E76"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Notifikasi" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {menus.map((item, index) => (
            <View
              key={index}
              style={[
                styles.item,

                index !== menus.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor:
                    '#F1F1F1',
                },
              ]}
            >
              <View style={styles.textContainer}>
                <Text style={styles.title}>
                  {item.title}
                </Text>

                <Text
                  style={styles.description}
                >
                  {item.description}
                </Text>
              </View>

              <Switch
                value={item.value}
                onValueChange={
                  item.onChange
                }
                trackColor={{
                  false: '#D1D5DB',
                  true: '#A7F3D0',
                }}
                thumbColor={
                  item.value
                    ? '#199E76'
                    : '#9CA3AF'
                }
                disabled={saving}
              />
            </View>
          ))}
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
    overflow: 'hidden',
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    padding: 18,
  },

  textContainer: {
    flex: 1,
    paddingRight: 16,
  },

  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },

  description: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: '#6B7280',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});