import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView,
  Platform, Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { useAuth } from '../context/AuthContext';
import { AuthStackParams } from '../../navigation/AuthStack';
import { Images } from '../../../assets/assets';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../../components/Input';
import Button from '../../components/PrimaryButton';
import GoogleButton from '../../components/GoogleButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginMember } from '../../api/auth';
import { getFcmToken } from '../../utils/fcm';

type Props = NativeStackScreenProps<AuthStackParams, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  // const { login } = useAuth();

  const [apiMessage, setApiMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [nik, setNik] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  

  const [errors, setErrors] = useState({
    nik: '',
    password: '',
  });

  const handleLogin = async () => {
    setApiMessage('');
    const fcmToken = await getFcmToken();

    let valid = true;
    const newErrors = { nik: '', password: '' };

    if (!nik) {
      newErrors.nik = 'NIK wajib diisi';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password wajib diisi';
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    setLoading(true);

    const res = await loginMember({
      nik,
      password,
      fcm_token: fcmToken,
    });

    setLoading(false);

    if (!res.success) {
      setIsError(true);
      setApiMessage(res.message);
      return;
    }

    const email =
      res.data?.data?.email ||
      res.data?.email ||
      '';

    const otpToken =
      res.data?.data?.otp_token ||
      res.data?.otp_token ||
      '';

    await AsyncStorage.multiSet([
      ['authtoken', otpToken],
      ['authstatus', 'login'],
    ]);

    setIsError(false);
    setApiMessage(res.message);

    setTimeout(() => {
      navigation.navigate('OtpVerification', {
        email,
        token: otpToken,
      });
    }, 800);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Image
          source={Images.loginLogo}
          style={{ width: 24, height: 24, marginBottom: 32 }}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Text style={styles.title}>Masuk ke Akun Anda</Text>
          <Text style={styles.subtitle}>Masukkan NIK dan Password Anda</Text>

          {/* NIK */}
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
          {errors.nik ? <Text style={styles.error}>{errors.nik}</Text> : null}

          {/* PASSWORD */}
          <Input
            label="Password"
            placeholder="Password"
            type="text"
            password
            value={password}
            error={!!errors.password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors({ ...errors, password: '' });
            }}
          />
          {errors.password ? (
            <Text style={styles.error}>{errors.password}</Text>
          ) : null}

          {/* Forgot Password */}
          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            style={styles.forgotWrapper}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Gradient Button */}
          <Button
            title="Masuk"
            onPress={handleLogin}
            loading={loading}
            disabled={!nik || !password}
          />

          {apiMessage ? (
            <View
              style={{
                marginTop: 12,
                padding: 12,
                borderRadius: 10,
                backgroundColor: isError ? '#FEE2E2' : '#DCFCE7',
                borderWidth: 1,
                borderColor: isError ? '#EF4444' : '#16A34A',
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: isError ? '#DC2626' : '#15803D',
                }}
              >
                {apiMessage}
              </Text>
            </View>
          ) : null}

          {/* Divider */}
          {/* <View style={styles.dividerContainer}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>Atau</Text>
            <View style={styles.line} />
          </View> */}

          {/* Google Login */}
          {/* <GoogleButton onPress={() => Alert.alert('Google Login')} /> */}

        </KeyboardAvoidingView>
      </View>

      {/* REGISTER */}
      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>
          Belum punya akun?{' '}
          <Text style={styles.linkBold}>Daftar</Text>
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
    color: '#000000',
    marginBottom: 12,
    maxWidth: 182,
  },

  subtitle: {
    fontSize: 15,
    color: '#6C7278',
    marginBottom: 32,
  },

  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 8,
    marginTop: -4,
  },

  forgotWrapper: {
    alignItems: 'flex-end',
    marginBottom: 24,
  },

  forgotText: {
    color: '#6C7278',
    fontSize: 10,
    fontWeight: '500',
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