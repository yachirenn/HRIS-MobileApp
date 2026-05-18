import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';

import AppHeader from '../../components/AppHeader';
import Input from '../../components/Input';
import Button from '../../components/PrimaryButton';

export default function AddressScreen() {
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : 'height'
        }
      >
        <AppHeader title="Alamat" />

        {/* MAP */}
        <View style={styles.mapContainer}>
          
          {/* TODO: GOOGLE MAPS */}
          {/*
          <MapView
            style={StyleSheet.absoluteFill}
          />
          */}


          {/* GPS BUTTON */}
          <LinearGradient
            colors={['#AED63B', '#199E76']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gpsButton}
          >
            <Ionicons
              name="locate"
              size={22}
              color="#fff"
            />
          </LinearGradient>
        </View>

        {/* BOTTOM SHEET */}
        <View style={styles.bottomSheet}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingBottom: 0,
            }}
          >
            <Input
              placeholder="Cari alamat..."
              value={search}
              onChangeText={setSearch}
            />

            {/* SELECTED LOCATION */}
            <View style={styles.locationCard}>
              <View style={styles.locationHeader}>
                <Ionicons
                  name="location"
                  size={18}
                  color="#199E76"
                />

                <Text style={styles.locationTitle}>
                  JCH by Coding Collective
                </Text>
              </View>

              <Text style={styles.locationAddress}>
                Jl. Patih Singoranu, Sorosutan,
                Kec. Umbulharjo, Kota Yogyakarta,
                Daerah Istimewa Yogyakarta 55198
              </Text>
            </View>

            <Button
              title="Simpan"
              onPress={() => {}}
              style={{ marginTop: 20 }}
            />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },

  mapContainer: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    position: 'relative',
  },

  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },

  mapPlaceholderText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
  },

  mapPlaceholderSubtext: {
    marginTop: 6,
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 18,
  },

  pinWrapper: {
    position: 'absolute',
    top: '45%',
    left: '50%',
    marginLeft: -22,
    marginTop: -22,
  },

  pin: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#199E76',

    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 6,
  },

  gpsButton: {
    position: 'absolute',
    right: 16,
    bottom: 36,

    width: 56,
    height: 56,
    borderRadius: 28,

    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 6,
  },

  bottomSheet: {
    backgroundColor: '#fff',

    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,

    padding: 18,

    marginTop: -24,

    minHeight: 260,
  },

  locationCard: {
    marginTop: 18,

    borderWidth: 1,
    borderColor: '#F1F1F1',

    borderRadius: 14,

    padding: 14,
  },

  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  locationTitle: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },

  locationAddress: {
    marginTop: 10,
    fontSize: 13,
    lineHeight: 20,
    color: '#6B7280',
  },
});