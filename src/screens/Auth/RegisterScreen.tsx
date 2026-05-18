import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView,
  Platform, Image, ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParams } from '../../navigation/AuthStack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Images } from '../../../assets/assets';

import Input from '../../components/Input';
import Button from '../../components/PrimaryButton';
import GoogleButton from '../../components/GoogleButton';
import { register } from '../../api/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFcmToken } from '../../utils/fcm';

type Props = NativeStackScreenProps<AuthStackParams, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [nik, setNik] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    name: '',
    nik: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [apiError, setApiError] = useState('');
  const [apiSuccess, setApiSuccess] = useState('');

  const handleRegister = async () => {
    setApiError('');
    setApiSuccess('');
    const fcmToken = await getFcmToken();

    let valid = true;
    const newErrors = {
      name: '',
      nik: '',
      email: '',
      password: '',
      confirmPassword: '',
    };

    if (!name) {
      newErrors.name = 'Nama wajib diisi';
      valid = false;
    }
    if (!nik) {
      newErrors.nik = 'NIK wajib diisi';
      valid = false;
    } else if (nik.length < 16) {
      newErrors.nik = 'NIK harus 16 digit';
      valid = false;
    }

    if (!email) {
      newErrors.email = 'Email wajib diisi';
      valid = false;
    } else if (!email.includes('@')) {
      newErrors.email = 'Email tidak valid';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password wajib diisi';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Minimal 6 karakter';
      valid = false;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Konfirmasi password wajib diisi';
      valid = false;
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Password tidak sama';
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    setLoading(true);

    const res = await register({
      name,
      nik,
      email,
      password,
      password_confirmation: confirmPassword,
      fcm_token: fcmToken,
    });

    setLoading(false);

    if (!res.success) {
      setApiError(res.message);
      return;
    }

    console.log('Register success:', res);

    const emailUser = res.data?.user.email;
    const token = res.data?.user.otp_token;

    if (!token) {
      setApiError('OTP token tidak ditemukan');
      return;
    }

    await AsyncStorage.multiSet([
      ['authtoken', token],
      ['authstatus', 'register'],
    ]);

    navigation.navigate('OtpVerification', {
      email: emailUser,
      token,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* HEADER */}
        <View>
          <Image
            source={Images.loginLogo}
            style={{ width: 24, height: 24, marginBottom: 32 }}
          />

          <Text style={styles.title}>Daftar Akun</Text>
          <Text style={styles.subtitle}>
            Daftarkan akun Anda untuk melanjutkan.
          </Text>
        </View>

        {/* CONTENT */}
        <View style={{ flex: 1 }}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: 16,
            }}
          >
            {/* INPUT */}
            <View>
              <Input
                label="Nama Lengkap"
                placeholder="Nama Lengkap"
                type="text"
                value={name}
                error={!!errors.name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
              />
              {errors.name && <Text style={styles.error}>{errors.name}</Text>}

              <Input
                label="NIK"
                placeholder="NIK"
                type="number"
                value={nik}
                error={!!errors.nik}
                onChangeText={(text) => {
                  setNik(text);
                  if (errors.nik) setErrors({ ...errors, nik: '' });
                }}
              />
              {errors.nik && <Text style={styles.error}>{errors.nik}</Text>}

              <Input
                label="E-mail"
                placeholder="example@mail.com"
                type="email"
                value={email}
                error={!!errors.email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
              />
              {errors.email && <Text style={styles.error}>{errors.email}</Text>}

              <Input
                label="Password"
                placeholder="Password"
                password
                value={password}
                error={!!errors.password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) setErrors({ ...errors, password: '' });
                }}
              />
              {errors.password && (
                <Text style={styles.error}>{errors.password}</Text>
              )}

              <Input
                label="Konfirmasi Password"
                placeholder="Password"
                password
                value={confirmPassword}
                error={!!errors.confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  if (errors.confirmPassword)
                    setErrors({ ...errors, confirmPassword: '' });
                }}
              />
              {errors.confirmPassword && (
                <Text style={styles.error}>{errors.confirmPassword}</Text>
              )}
            </View>

            {/* BUTTON AREA */}
            <View style={{ marginTop: 16 }}>
              <Button
                title="Daftar"
                onPress={handleRegister}
                loading={loading}
              />

              {/* TOAST */}
              {apiError ? (
                <View style={styles.toastError}>
                  <Text style={styles.toastTextError}>{apiError}</Text>
                </View>
              ) : null}

              {apiSuccess ? (
                <View style={styles.toastSuccess}>
                  <Text style={styles.toastTextSuccess}>{apiSuccess}</Text>
                </View>
              ) : null}

              {/* <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <Text style={styles.dividerText}>Atau</Text>
                <View style={styles.line} />
              </View>

              <GoogleButton onPress={() => {}} /> */}
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      {/* FOOTER */}
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>
          Sudah punya akun?{' '}
          <Text style={styles.linkBold}>Login</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 24,
    paddingHorizontal: 28,
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 14,
    color: '#6C7278',
    marginBottom: 32,
  },

  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 8,
    marginTop: -4,
  },

  toastError: {
    backgroundColor: '#FEE2E2',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'red',

  },

  toastSuccess: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#199E76',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  toastTextError: {
    fontSize: 12,
    color: 'red',
  },
  toastTextSuccess: {
    fontSize: 12,
    color: 'green',
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },

  dividerText: {
    marginHorizontal: 10,
    color: '#6C7278',
    fontSize: 12,
  },

  link: {
    textAlign: 'center',
    marginTop: 24,
    color: '#6C7278',
    fontSize: 12,
  },

  linkBold: {
    color: '#199E76',
    fontWeight: '600',
  },
});