import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

type Props = {
  activeTab: 'home' | 'attendance' | 'document' | 'certificate';
};

export default function BottomNav({ activeTab }: Props) {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
        <NavItem
        icon="home-outline"
        label="Beranda"
        active={activeTab === 'home'}
        onPress={() => navigation.navigate('Home')}
        style={{ borderTopLeftRadius: 16 }}
        />

        <NavItem
        icon="scan-outline"
        label="Absensi"
        active={activeTab === 'attendance'}
        onPress={() => navigation.navigate('Absence')}
        />

        <NavItem
        icon="document-text-outline"
        label="Dokumen"
        active={activeTab === 'document'}
        onPress={() => navigation.navigate('Document')}
        />

        <NavItem
        icon="ribbon-outline"
        label="Sertifikat"
        active={activeTab === 'certificate'}
        onPress={() => navigation.navigate('Certificate')}
        style={{ borderTopRightRadius: 16 }}
        />
    </View>
  );
}

function NavItem({
  icon,
  label,
  active,
  style,
  onPress,
}: {
  icon: string;
  label: string;
  active?: boolean;
  style?: any;
  onPress?: () => void;
}) {
  if (active) {
    return (
      <LinearGradient
        colors={[
          'rgba(25,158,118,0.2)',
          'rgba(25,158,118,0)',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.activeItem, style]}
      >
        <Ionicons name={icon as any} size={22} color="#199E76" />
        <Text style={styles.activeLabel}>{label}</Text>
      </LinearGradient>
    );
  }

  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Ionicons name={icon as any} size={22} color="#8A8F98" />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 64,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',

    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,

  },

  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
  },

  label: {
    fontSize: 12,
    color: '#8A8F98',
    marginTop: 4,
  },

  activeLabel: {
    fontSize: 12,
    color: '#199E76',
    fontWeight: '600',
    marginTop: 4,
  },
});