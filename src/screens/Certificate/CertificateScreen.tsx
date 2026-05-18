import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';
import ComingSoon from '../../components/ComingSoon';

export default function CertificateScreen() {
  const [activeTab, setActiveTab] = useState<'cert' | 'history'>('cert');

  const release = false;

  return (
    <SafeAreaView style={styles.container}>
      
      {/* TAB */}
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
        <View style={{ flex: 1 }}>
          
          {/* SEARCH */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={18} color="#999" />
            <TextInput
              placeholder="Cari sertifikat..."
              placeholderTextColor="#999"
              style={styles.searchInput}
            />
          </View>

          {/* TITLE */}
          <Text style={styles.sectionTitle}>Daftar Sertifikat</Text>

          {/* EMPTY */}
          <View style={styles.empty}>
            <Ionicons name="file-tray-outline" size={60} color="#999" />
            <Text style={styles.emptyText}>
              Belum ada daftar sertifikat.
            </Text>
          </View>

          {/* FAB */}
          {/* <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={['#199E76', '#AED63B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.fab}
            >
              <Ionicons name="add" size={26} color="#fff" />
            </LinearGradient>
          </TouchableOpacity> */}
        </View>
      ) : (
        !release ? (
          <ComingSoon />
        )
          : (
            <View style={{ flex: 1 }}>
          
          {/* SCORE CARD */}
          <LinearGradient
            colors={['#199E76', '#AED63B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.scoreCard}
          >
            <Text style={styles.scoreTitle}>Skor Kepatuhan</Text>
            <Text style={styles.scoreDate}>
              1 Januari - 6 Januari 2025
            </Text>

            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>

            <View style={styles.scoreBadge}>
              <Text style={styles.scoreText}>97</Text>
            </View>
          </LinearGradient>

          {/* SEARCH */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={18} color="#999" />
            <TextInput
              placeholder="Cari riwayat skor..."
              placeholderTextColor="#999"
              style={styles.searchInput}
            />
          </View>

          {/* FILTER */}
          <View style={styles.filterRow}>
            <Chip label="Pilih Tahun" icon="calendar-outline" />
            <Chip label="Pilih Tanggal" icon="calendar-outline" />
          </View>

          {/* TITLE */}
          <Text style={styles.sectionTitle}>Daftar Riwayat Skor</Text>

          {/* EMPTY */}
          <View style={styles.empty}>
            <Ionicons name="file-tray-outline" size={60} color="#999" />
            <Text style={styles.emptyText}>
              Belum ada riwayat skor.
            </Text>
          </View>
        </View>
        )
      )}
    </SafeAreaView>
  );
}

function TabItem({
  label,
  active,
  onPress,
}: any) {
  if (active) {
    return (
      <TouchableOpacity style={{ flex: 1 }} onPress={onPress}>
        <LinearGradient
          colors={[
            'rgba(25,158,118,0)',
            'rgba(25,158,118,0.1)',
          ]}
          style={styles.activeTabContainer}
        >
          <Text style={styles.activeTabText}>{label}</Text>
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

function Chip({ label, icon }: any) {
  return (
    <View style={styles.chip}>
      <Ionicons name={icon} size={14} color="#666" />
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 32,
    paddingTop: 24,
  },

  tabContainer: {
    flexDirection: 'row',
    marginBottom: 32,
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

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#6C7278',
    marginBottom: 12,
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 10,
    fontSize: 14,
  },

  sectionTitle: {
    marginTop: 12,
    marginBottom: 8,
    color: '#6C7278',
    fontWeight: '600',
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    marginTop: 10,
    color: '#888',
  },

  fab: {
    position: 'absolute',
    right: 0,
    bottom: 35,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  scoreCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  scoreTitle: {
    color: '#fff',
    fontWeight: '600',
  },

  scoreDate: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },

  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 10,
    marginTop: 12,
  },

  progressFill: {
    width: '90%',
    height: 6,
    backgroundColor: '#fff',
    borderRadius: 10,
  },

  scoreBadge: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  scoreText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#199E76',
  },

  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#6C7278',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },

  chipText: {
    fontSize: 12,
    color: '#666',
  },
});