import React, { useState } from 'react';
import {
  View, Text, StyleSheet,
  KeyboardAvoidingView, Platform, TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParams } from '../../navigation/AuthStack';
import { SafeAreaView } from 'react-native-safe-area-context';

import Input from '../../components/Input';
import Button from '../../components/PrimaryButton';

type Props = NativeStackScreenProps<AuthStackParams, 'ForgotPassword'>;

export default function ForgotPasswordScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    if (!email) {
      setError('Email wajib diisi');
      return;
    }

    if (!email.includes('@')) {
      setError('Format email tidak valid');
      return;
    }

    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1000));
      setSuccess('Tautan reset password telah dikirim');
    } catch (e) {
      setError('Terjadi kesalahan, coba lagi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Lupa{"\n"}Password?</Text>
          <Text style={styles.subtitle}>
            Masukkan email yang terdaftar untuk menerima{"\n"}
            tautan pengaturan ulang password.
          </Text>
        </View>

        {/* CONTENT */}
        <View style={styles.content}>
          <Input
            label="E-mail"
            placeholder="example@mail.com"
            type="email"
            error={error !== ''}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (error) setError('');
            }}
          />

          {/* ERROR */}
          {error ? <Text style={styles.error}>{error}</Text> : null}

          {/* SUCCESS */}
          {success ? <Text style={styles.success}>{success}</Text> : null}

          <Text style={styles.helper}>
            Kami akan mengirimkan tautan untuk mengatur ulang password Anda.
          </Text>

          {/* BUTTON (MEPET KE ATAS) */}
          <View style={{ marginTop: 16 }}>
            <Button
              title="Kirim"
              onPress={handleSubmit}
              loading={loading}
            />
          </View>

          {/* BACK BUTTON */}
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Text style={styles.outlineText}>Kembali</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
  },

  header: {
    marginTop: 40,
    marginBottom: 24,
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#000',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 14,
    color: '#6C7278',
    lineHeight: 20,
  },

  content: {
    flex: 1,
  },

  helper: {
    fontSize: 12,
    color: '#6C7278',
    marginTop: 8,
  },

  error: {
    color: 'red',
    fontSize: 12,
    marginTop: 6,
  },

  success: {
    color: '#199E76',
    fontSize: 12,
    marginTop: 6,
  },

  outlineBtn: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },

  outlineText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111',
  },
});