import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import AppHeader from '../../components/AppHeader';
import Input from '../../components/Input';
import Button from '../../components/PrimaryButton';

import { changePassword } from '../../api/profile';

export default function PasswordScreen() {
  const [loading, setLoading] = useState(false);

  const [apiMessage, setApiMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [oldPassword, setOldPassword] =
    useState('');

  const [newPassword, setNewPassword] =
    useState('');

  const [confirmPassword, setConfirmPassword] =
    useState('');

  const handleSave = async () => {
    setApiMessage('');

    if (
      !oldPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      setIsError(true);
      setApiMessage('Semua field wajib diisi');
      return;
    }

    if (newPassword !== confirmPassword) {
      setIsError(true);
      setApiMessage(
        'Konfirmasi password tidak cocok'
      );
      return;
    }

    setLoading(true);

    const res = await changePassword({
      old_password: oldPassword,
      new_password: newPassword,
      new_password_confirmation: confirmPassword,
    });

    setLoading(false);

    if (!res.success) {
      setIsError(true);

      setApiMessage(
        res.message || 'Gagal mengganti password'
      );

      return;
    }

    setIsError(false);

    setApiMessage(
      res.message || 'Password berhasil diperbarui'
    );

    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Password" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Input
            label="Password Lama"
            placeholder="Password Lama"
            value={oldPassword}
            onChangeText={setOldPassword}
            password
          />

          <Input
            label="Password Baru"
            placeholder="Masukkan Password Baru"
            value={newPassword}
            onChangeText={setNewPassword}
            password
          />

          <Input
            label="Konfirmasi Password Baru"
            placeholder="Konfirmasi Password Baru"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            password
          />
        </View>

        <Button
          title="Simpan"
          onPress={handleSave}
          loading={loading}
          style={{ marginTop: 24 }}
        />

        {apiMessage ? (
          <View
            style={[
              styles.alertBox,
              {
                backgroundColor: isError
                  ? '#FEE2E2'
                  : '#DCFCE7',

                borderColor: isError
                  ? '#EF4444'
                  : '#16A34A',
              },
            ]}
          >
            <Text
              style={{
                fontSize: 12,
                color: isError
                  ? '#DC2626'
                  : '#15803D',
              }}
            >
              {apiMessage}
            </Text>
          </View>
        ) : null}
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
    paddingBottom: 40,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
  },

  alertBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
});