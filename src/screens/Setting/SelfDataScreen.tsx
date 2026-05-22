import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import Input from '../../components/Input';

import AppHeader from '../../components/AppHeader';
import Button from '../../components/PrimaryButton';

import { getProfile, updateProfile } from '../../api/profile';
import {Images} from '../../../assets/assets';

import AsyncStorage from '@react-native-async-storage/async-storage';


export default function PersonalDataScreen() {
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [profile, setProfile] = useState<any>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [nik, setNik] = useState('');

  const [photo, setPhoto] = useState<any>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const res = await getProfile();

    if (res.success) {
      const data = res.data.data;

      setProfile(data);

      setName(data.personal?.name || '');
      setEmail(data.personal?.email || '');
      setPhone(data.personal?.phone || '');
      setNik(data.personal?.nik || '');
    }
  };

const pickImage = async () => {
  try {
    const image = await ImagePicker.openPicker({
      mediaType: 'photo',
      compressImageQuality: 0.5,
      width: 800,
      height: 800,
      cropping: true,
    });

    const formattedImage = {
      uri: image.path,
      type: image.mime,
      name: `profile_${Date.now()}.jpg`,
    };

    console.log('IMAGE:', formattedImage);

    setPhoto(formattedImage);
  } catch (error) {
    console.log(error);
  }
};


const handleSave = async () => {
  setApiMessage('');

  setLoading(true);

  const res = await updateProfile({
    name,
    email,
    phone,
    photo,
  });

  setLoading(false);

  if (!res.success) {
    setIsError(true);
    setApiMessage(
      res.message || 'Gagal memperbarui profil'
    );
    return;
  }

  setIsError(false);
  setApiMessage(
    res.message || 'Profil berhasil diperbarui'
  );

  fetchProfile();
};

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Data Diri" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          
          {/* PHOTO */}
          <View style={styles.photoWrapper}>
            <Image
              source={
                photo?.uri
                  ? { uri: photo.uri }
                  : profile?.personal?.photo_url
                  ? { uri: profile.personal.photo_url }
                  : Images.blankProfile
              }
              style={styles.photo}
            />

            {/* <TouchableOpacity
              style={styles.cameraBtn}
              activeOpacity={0.8}
              onPress={pickImage}
            >
              <Ionicons
                name="camera"
                size={14}
                color="#199E76"
              />
            </TouchableOpacity> */}
          </View>

          {/* FORM */}
            <Input
            label="Nama Lengkap"
            placeholder="Nama Lengkap"
            value={name}
            onChangeText={setName}
            />
            
            <Input
            label="NIK/NIP"
            placeholder="NIK/NIP"
            value={nik}
            disabled={profile?.personal?.nik_verified}
            onChangeText={setNik}
            />

            <Input
            label="E-mail"
            placeholder="E-mail"
            value={email}
            type="email"
            onChangeText={setEmail}
            />

            <Input
              label="Nomor HP"
              placeholder="Nomor HP"
              value={phone}
              type="number"
              onChangeText={(text) => {
                const numericOnly = text.replace(/[^0-9]/g, '');
                setPhone(numericOnly);
              }}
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
                style={{
                marginTop: 12,
                padding: 12,
                borderRadius: 10,
                backgroundColor: isError
                    ? '#FEE2E2'
                    : '#DCFCE7',
                borderWidth: 1,
                borderColor: isError
                    ? '#EF4444'
                    : '#16A34A',
                }}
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

  photoWrapper: {
    alignSelf: 'center',
    marginBottom: 24,
  },

  photo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E5E7EB',
  },

  cameraBtn: {
    position: 'absolute',
    right: -2,
    bottom: -2,

    width: 26,
    height: 26,
    borderRadius: 13,

    backgroundColor: '#fff',

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#DADADA',
  },

  inputWrapper: {
    marginBottom: 16,
  },

  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
    fontWeight: '500',
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#111',
    backgroundColor: '#fff',
  },

  disabledInput: {
    backgroundColor: '#F3F4F6',
    color: '#999',
  },
});