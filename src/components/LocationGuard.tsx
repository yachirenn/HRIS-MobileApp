import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { useLocation } from '../context/LocationContext';

export default function LocationGuard() {
  const { locationEnabled, refreshLocation } = useLocation();

  return (
    <Modal visible={!locationEnabled} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>Lokasi Tidak Aktif</Text>
          <Text style={styles.desc}>
            Aplikasi membutuhkan lokasi. Aktifkan GPS Anda.
          </Text>

            <TouchableOpacity
            style={styles.button}
            onPress={() => Linking.openSettings()}
            >
            <Text style={{ color: '#fff', fontWeight: '600' }}>
                Buka Pengaturan
            </Text>
            </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  box: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },

  desc: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#199E76',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
});