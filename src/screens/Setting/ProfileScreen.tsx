import React, { useCallback, useState } from 'react';
import { getProfile } from '../../api/profile';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
import AppHeader from '../../components/AppHeader';
import { useAuth } from '../../context/AuthContext';
import ConfirmModal from '../../components/ConfirmModal';
import ProfileSkeleton from '../../components/ProfileSkeleton';
import { Images } from '../../../assets/assets';


type MenuItem = {
  label: string;
  icon: string;
  screen?: string;
  action?: () => void;
  right?: string;
  danger?: boolean;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

export default function ProfileScreen() {
  const navigation = useNavigation<any>();
  const { logout } = useAuth();
  const [showLogout, setShowLogout] = useState(false);
  const [profile, setProfile] = useState<any>(null);
 const [loading, setLoading] = useState(true);

const handleLogout = () => {
  setShowLogout(true);
};

useFocusEffect(
  useCallback(() => {
    const fetchProfile = async () => {
      const res = await getProfile();

    if (res.success) {
      setProfile(res.data.data);
    }

    setLoading(false);
  };

  fetchProfile();
  }, [])
);

  const menuSections: MenuSection[] = [
    {
      title: 'Akun',
      items: [
        { label: 'Data Diri', icon: 'person-outline', screen: 'SelfData' },
        { label: 'Data Pekerjaan', icon: 'briefcase-outline', screen: 'JobData' },
        { label: 'Tanda Tangan Digital', icon: 'create-outline', screen: 'Signature' },
        { label: 'Password', icon: 'lock-closed-outline', screen: 'Password' },
        { label: 'Alamat', icon: 'location-outline', screen: 'Location' },
      ],
    },
    {
      title: 'Preferensi',
      items: [
        { label: 'Notifikasi', icon: 'notifications-outline', screen: 'Notification' },
        {
          label: 'Bahasa',
          icon: 'language-outline',
          right: 'Bahasa Indonesia',
          screen: 'Language',
        },
        { label: 'Verifikasi Biometrik', icon: 'finger-print-outline', screen: 'Biometric' },
      ],
    },
    {
      title: 'Umum',
      items: [
        { label: 'Pusat Bantuan', icon: 'help-circle-outline', screen: 'HelpCenter' },
        { label: 'Tentang Kami', icon: 'information-circle-outline', screen: 'About' },
        {
          label: 'Keluar Akun',
          icon: 'log-out-outline',
          danger: true,
          action: handleLogout,
        },
      ],
    },
  ];

    if (loading) {
    return (
        <SafeAreaView style={styles.container}>
        <AppHeader title="Profil" />
        <ProfileSkeleton />
        </SafeAreaView>
    );
    }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Profil" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <Image
            source={

              profile?.personal?.photo_url ? { uri: profile.personal.photo_url }
                : Images.blankProfile
            }
            style={styles.photo}
          />


          <View style={{ marginLeft: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.name} numberOfLines={1}>
                {profile?.personal?.name || '...'}
              </Text>

              <Ionicons
                name="checkmark-circle"
                size={16}
                color="#199E76"
                style={{ marginLeft: 6 }}
              />
            </View>
            
            <Text style={styles.nik}>
              {profile?.personal?.nik || '-'}
            </Text>
          </View>
        </View>

        {/* MENU */}
        {menuSections.map((section, index) => (
          <View key={index}>
            <Text style={styles.section}>{section.title}</Text>

            <View style={styles.card}>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.item, i !== 0 && { borderTopWidth: 1, borderTopColor: '#F8F8F8' }]}
                  onPress={() => {
                    if (item.action) {
                      item.action();
                    } else if (item.screen) {
                      navigation.navigate(item.screen);
                    }
                  }}
                >
                  <View style={styles.left}>
                    <Ionicons
                      name={item.icon as any}
                      size={16}
                      color={item.danger ? '#E53935' : '#000'}
                    />
                    <Text
                      style={[
                        styles.itemText,
                        item.danger && { color: '#E53935' },
                      ]}
                    >
                      {item.label}
                    </Text>
                  </View>

                  <View style={styles.right}>
                    {item.right && (
                      <Text style={styles.rightText}>{item.right}</Text>
                    )}
                    {!item.danger && (
                      <Ionicons name="chevron-forward" size={16} color="#000" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
      <ConfirmModal
        visible={showLogout}
        title="Keluar Akun"
        description="Apakah kamu yakin ingin logout?"
        onCancel={() => setShowLogout(false)}
        onConfirm={async () => {
            setShowLogout(false);
            await logout();
        }}
        />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  profileCard: {
    backgroundColor: '#fff',
    marginTop: 16,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ddd',
  },

  name: {
    fontSize: 20,
    fontWeight: '600',
    maxWidth: 200,  
  },

  nik: {
    fontSize: 12,
    color: '#B7B7B7',
    marginTop: 2,
  },

  section: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    color: '#888',
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 14,
    paddingVertical: 4,
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  itemText: {
    fontSize: 12,
    color: '#000000',
    fontWeight: '500',
  },

  rightText: {
    fontSize: 12,
    color: '#000000',
    marginRight: 10,
  },
  photo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E5E7EB',
  },
});