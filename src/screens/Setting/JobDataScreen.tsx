import React, { useEffect, useState } from 'react';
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

import { getProfile } from '../../api/profile';
import { updateEmployeeProfile } from '../../api/profile';

export default function JobDataScreen() {
  const [loading, setLoading] = useState(false);

  const [apiMessage, setApiMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [institutionId, setInstitutionId] =
    useState('');

  const [institution, setInstitution] =
    useState('');

  const [unit, setUnit] = useState('');

  const [position, setPosition] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const res = await getProfile();

    if (res.success) {
      const data = res.data.data;

      setInstitution(
        data.employment?.institution || ''
      );

      setInstitutionId(
        data.employment?.institution_id || ''
      );

      setUnit(data.employment?.work_unit || '');

      setPosition(
        data.employment?.job_position || ''
      );
    }
  };

  const handleSave = async () => {
    setApiMessage('');

    setLoading(true);

    const res = await updateEmployeeProfile({
      institution_id: institutionId,
      unit,
      position,
    });

    setLoading(false);

    if (!res.success) {
      setIsError(true);

      setApiMessage(
        res.message ||
          'Gagal memperbarui data pekerjaan'
      );

      return;
    }

    setIsError(false);

    setApiMessage(
      res.message ||
        'Data pekerjaan berhasil diperbarui'
    );

    fetchProfile();
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Data Pekerjaan" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Input
            label="Instansi"
            placeholder="Nama Instansi"
            disabled
            value={"Coding Collective"}
            onChangeText={setInstitution}
          />

          <Input
            label="Unit Kerja"
            placeholder="Nama Unit Kerja"
            value={unit}
            onChangeText={setUnit}
          />

          <Input
            label="Jabatan"
            placeholder="Nama Jabatan"
            value={position}
            onChangeText={setPosition}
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