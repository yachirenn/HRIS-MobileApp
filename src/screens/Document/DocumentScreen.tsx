import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';
import PrimaryButton from '../../components/PrimaryButton';
import ComingSoon from '../../components/ComingSoon';

export default function DocumentScreen() {
  const [activeTab, setActiveTab] = useState<'explore' | 'mydoc'>('explore');

  const templates = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    title: `Template Dokumen ${i + 1}`,
    premium: i % 1.5 === 0,
  }));

  const release = false;


  return (
    <SafeAreaView style={styles.container}>
      
      {/* TAB */}
        <View style={styles.tabContainer}>
            <TabItem
                label="Eksplor"
                active={activeTab === 'explore'}
                onPress={() => setActiveTab('explore')}
            />

            <TabItem
                label="Dokumen Saya"
                active={activeTab === 'mydoc'}
                onPress={() => setActiveTab('mydoc')}
            />
        </View>

      {!release ? (
        <ComingSoon />
      ) : (
        <>
          {activeTab === 'explore' ? (
            <View style={{ flex: 1 }}>
              
              {/* SEARCH */}
                <View style={styles.searchContainer}>
                <Ionicons name="search-outline" size={18} color="#999" />
    
                <TextInput
                    placeholder="Cari template dokumen..."
                    placeholderTextColor="#999"
                    style={styles.searchInput}
                />
                </View>
    
              {/* FILTER */}
              <View style={styles.filterRow}>
                <Chip active label="Semua" />
                <Chip label="Free" />
                <Chip label="Pro" />
              </View>
    
              {/* GRID */}
              <FlatList
                data={templates}
                numColumns={2}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <TemplateCard item={item} />}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                contentContainerStyle={{ paddingBottom: 100 }}
              />
            </View>
          ) : (
            <View style={{ flex: 1 }}>
              
              {/* TOP UP */}
                <PrimaryButton
                title="Top Up E-Meterai"
                onPress={() => console.log('Top Up')}
                style={{ marginBottom: 10 }}
                icon={
                    <Ionicons name="qr-code-outline" size={18} color="#fff" />
                }
                />
    
              {/* SEARCH */}
                <View style={styles.searchContainer}>
                <Ionicons name="search-outline" size={18} color="#999" />
    
                <TextInput
                    placeholder="Cari dokumen..."
                    placeholderTextColor="#999"
                    style={styles.searchInput}
                />
                </View>
    
              {/* FILTER */}
              <View style={styles.filterRow}>
                <Chip active label="Semua" />
                <Chip label="Signed" />
                <Chip label="Pending" />
                <Chip label="Rejected" />
              </View>
    
              {/* EMPTY */}
              <View style={styles.empty}>
                <Ionicons name="file-tray-outline" size={60} color="#999" />
                <Text style={{ marginTop: 10, color: '#888' }}>
                  Belum ada dokumen.
                </Text>
              </View>
    
              {/* FLOAT BUTTON */}
                <TouchableOpacity activeOpacity={0.8}>
                <LinearGradient
                    colors={['#199E76', '#AED63B']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.fab}
                >
                    <Ionicons name="add" size={26} color="#fff" />
                </LinearGradient>
                </TouchableOpacity>
            </View>
          )}
        </>
      )}

      {/* CONTENT */}
    </SafeAreaView>
  );
}

function Chip({ label, active }: any) {
  return (
    <View style={[styles.chip, active ? styles.chipActive : styles.chipBase]}>
      <Text style={[styles.chipText, active && { color: '#fff' }]}>
        {label}
      </Text>
    </View>
  );
}

function TemplateCard({ item }: any) {
  return (
    <View style={styles.card}>
      <View style={styles.thumbnail} />

      {item.premium && 
        <View style={styles.badge}>
            <Ionicons name="star" size={12} color="#fff" />
        </View>
      }



      <Text style={styles.cardText}>{item.title}</Text>
    </View>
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
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  tabContainer: {
    flexDirection: 'row',
    marginBottom: 32,
  },

  tab: {
    fontSize: 14,
    color: '#888',
    paddingBottom: 6,
  },

  activeTab: {
    color: '#199E76',
    borderBottomWidth: 2,
    borderColor: '#199E76',
  },

  search: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#6C7278',

  },

  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },

  chip: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },

  chipActive: {
    backgroundColor: '#199E76',
  },

  chipBase: {
    borderWidth: 1,
    borderColor: '#6C7278',
  },

  chipText: {
    fontSize: 12,
    color: '#555',
  },

  card: {
    width: '48.5%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },

  thumbnail: {
    height: 80,
    backgroundColor: '#eee',
    borderRadius: 8,
  },

  badge: {
    position: 'absolute',
    right: 14,
    top: 14,
    backgroundColor: '#F2C61F',
    borderRadius: 10,
    padding: 4,
  },

  cardText: {
    marginTop: 8,
    fontSize: 12,
    color: '#333',
  },

  topup: {
    backgroundColor: '#199E76',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fab: {
    position: 'absolute',
    right: 0,
    bottom: 35,
    backgroundColor: '#199E76',
    width: 48,
    height: 48,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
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
    marginBottom: 10,
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
  },
});