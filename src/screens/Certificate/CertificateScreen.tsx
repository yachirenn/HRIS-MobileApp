import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import Ionicons from '@react-native-vector-icons/ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

import ComingSoon from '../../components/ComingSoon';
import CertificateModal from '../../components/CertificateModal';

import { getCertificates } from '../../api/certificate';

export default function CertificateScreen() {
  const [activeTab, setActiveTab] =
    useState<'cert' | 'history'>('cert');

  const [search, setSearch] =
    useState('');

  const [loading, setLoading] =
    useState(false);

  const [selected, setSelected] =
    useState<any>(null);

  const [certificates, setCertificates] =
    useState<any[]>([]);

  useEffect(() => {
    fetchCertificates();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCertificates();
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchCertificates = async () => {
    try {
      setLoading(true);

      const response =
        await getCertificates({
          search,
        });

      if (response.success) {
        setCertificates(
          response.data.data.data || [],
        );
        console.log(
          'CERTIFICATE DATA:',
          response.data.data.data,
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    if (!date) return '-';

    return new Date(date).toLocaleDateString(
      'id-ID',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      },
    );
  };

  const renderCard = ({
    item,
  }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        setSelected(item)
      }
    >
      <Text
        style={styles.cardTitle}
        numberOfLines={1}
      >
        {item.name || 'Sertifikat'}
      </Text>

      <Text style={styles.cardDate}>
        {formatDate(item.period_start)}
        {' - '}
        {formatDate(item.period_end)}
      </Text>

      {item.url_preview ? (
        <Image
          source={{
            uri: item.url_preview,
          }}
          style={styles.imagePreview}
        />
      ) : (
      <View style={styles.preview}>
        <Ionicons
          name="document-outline"
          size={45}
          color="#CCC"
        />
      </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={styles.container}
    >
        <View style={styles.tabContainer}>
            <TabItem
                label="Sertifikat"
                active={activeTab === 'cert'}
                onPress={() => setActiveTab('cert')}
            />

            <TabItem
                label="Riwayat Kepatuhan"
                active={activeTab === 'history'}
                onPress={() => setActiveTab('history')}
            />
        </View>

      {activeTab === 'cert' ? (
        <>
          <View
            style={
              styles.searchContainer
            }
          >
            <Ionicons
              name="search-outline"
              size={18}
              color="#999"
            />

            <TextInput
              value={search}
              onChangeText={
                setSearch
              }
              placeholderTextColor="#999"
              placeholder="Cari sertifikat..."
              style={
                styles.searchInput
              }
            />
          </View>

          {loading ? (
            <ActivityIndicator
              size="large"
              color="#199E76"
            />
          ) : (
            <FlatList
              data={
                certificates
              }
              renderItem={
                renderCard
              }
              keyExtractor={(
                item,
              ) => item.id}
              numColumns={2}
              columnWrapperStyle={{
                justifyContent:
                  'space-between',
              }}
            />
          )}
        </>
      ) : (
        <ComingSoon />
      )}

      <CertificateModal
        visible={!!selected}
        data={selected}
        onClose={() =>
          setSelected(null)
        }
      />
    </SafeAreaView>
  );
}
function TabItem({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  if (active) {
    return (
      <TouchableOpacity style={{ flex: 1 }} onPress={onPress}>
        <LinearGradient
          colors={[
            'rgba(25,158,118,0)',
            'rgba(25,158,118,0.1)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.activeTabContainer}
        >
          <Text style={styles.activeTabText}>{label}</Text>

          {/* underline */}
          <View style={styles.activeLine} />
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.tabItem} onPress={onPress}>
      <Text style={styles.inactiveTabText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },

  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
  },

  searchInput: {
    flex: 1,
    height: 45,
    marginLeft: 10,
  },

  card: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 14,
    padding: 10,
    marginBottom: 15,
  },

  cardTitle: {
    fontWeight: '700',
    color: '#454652',
  },

  cardDate: {
    fontSize: 11,
    color: '#999',
    marginTop: 5,
    marginBottom: 10,
  },

  imagePreview: {
    height: 120,
    borderRadius: 10,
    width: '100%',
  },

  preview: {
    height: 120,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
    tabItem: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 12,
    },
  
    activeTabContainer: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 12,
    },
  
    activeTabText: {
      color: '#199E76',
      fontWeight: '600',
    },
  
    inactiveTabText: {
      color: '#888',
    },
  
    activeLine: {
      position: 'absolute',
      bottom: 0,
      height: 2,
      width: '100%',
      backgroundColor: '#199E76',
    },
});