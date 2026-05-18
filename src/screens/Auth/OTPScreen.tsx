import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { resendOtp, verifyOtp } from '../../api/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/PrimaryButton';

export default function OtpVerificationScreen({ navigation, route }: any) {
  const OTP_LENGTH = 6;
  const RESEND_TIME = 120;
  const { login } = useAuth();

  const email = route?.params?.email || '';

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [timer, setTimer] = useState(RESEND_TIME);
  const [apiMessage, setApiMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputs = useRef<TextInput[]>([]);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;

    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handleChange = (text: string, index: number) => {
    if (!/^\d?$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const isComplete = otp.every(item => item !== '');

  const handleVerify = async () => {
    const code = otp.join('');

    setLoading(true);
    setApiMessage('');

    const res = await verifyOtp(code);

    setLoading(false);

    if (!res.success) {
      setIsError(true);
      console.log('OTP verification:', res.message);
      setApiMessage(res.message);
      return;
    }

    setIsError(false);
    setApiMessage(res.message);

    const authToken =
      res.data?.token ||
      res.data?.access_token ||
      '';

    const user =
      res.data?.user || {
        id: '',
        name: '',
        nik: '',
      };

    await login(authToken, user);

    await AsyncStorage.multiRemove([
      'authtoken',
      'authstatus',
    ]);

    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainApp' }],
      });
    }, 1000);
  };

  const handleResend = async () => {
    if (timer > 0) return;

    setApiMessage('');

    const res = await resendOtp();

    if (!res.success) {
      setIsError(true);
      setApiMessage(res.message);
      return;
    }

    setIsError(false);
    setApiMessage(res.message);

    setOtp(Array(OTP_LENGTH).fill(''));
    setTimer(RESEND_TIME);
    inputs.current[0]?.focus();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* HEADER */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>

        {/* TITLE */}
        <Text style={styles.title}>Verifikasi{'\n'}OTP</Text>

        <Text style={styles.subtitle}>
          Kami telah mengirimkan enam digit kode ke email {email}.
        </Text>

        {/* TIMER */}
        <Text style={styles.timer}>{formatTime(timer)}</Text>

        {/* OTP INPUT */}
        <View style={styles.otpWrapper}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                if (ref) inputs.current[index] = ref;
              }}
              value={digit}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={({ nativeEvent }) =>
                handleBackspace(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              style={styles.input}
              textAlign="center"
            />
          ))}
        </View>

        {/* RESEND */}
        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Tidak menerima kode? </Text>

          <TouchableOpacity
            disabled={timer > 0}
            onPress={handleResend}
          >
            <Text
              style={[
                styles.resendButton,
                timer > 0 && { opacity: 0.4 },
              ]}
            >
              Kirim Ulang
            </Text>
          </TouchableOpacity>
        </View>


        {/* BUTTON */}
          <Button
            title="Verifikasi"
            onPress={handleVerify}
            loading={loading}
            disabled={!isComplete}
            style={{ marginTop: 28, height: 56 }}
          />
          
          {apiMessage ? (
            <View
              style={{
                marginTop: 14,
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 28,
    paddingTop: 20,
  },

  backButton: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    marginBottom: 24,
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 42,
  },

  subtitle: {
    marginTop: 14,
    fontSize: 14,
    lineHeight: 22,
    color: '#7B8794',
    width: '95%',
  },

  timer: {
    textAlign: 'center',
    marginTop: 38,
    fontSize: 28,
    fontWeight: '600',
    color: '#9CA3AF',
  },

  otpWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 26,
  },

  input: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
    backgroundColor: '#fff',
  },

  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },

  resendText: {
    color: '#9CA3AF',
    fontSize: 13,
  },

  resendButton: {
    color: '#199E76',
    fontSize: 13,
    fontWeight: '600',
  },

  button: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});