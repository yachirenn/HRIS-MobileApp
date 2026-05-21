import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import LinearGradient from 'react-native-linear-gradient';

import Ionicons from '@react-native-vector-icons/ionicons';

import { useLocation } from '../context/LocationContext';

import { useNavigation } from '@react-navigation/native';

import { getHome } from '../api/home';

export default function HomeScreen() {
  const navigation = useNavigation();

  const { location } = useLocation();

  const [loading, setLoading] = useState(true);

  const [homeData, setHomeData] = useState<any>(null);

  const [tasks, setTasks] = useState<any[]>([]);

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const formatTime = (dateString: string | null) => {
    if (!dateString) {
      return '--:--';
    }

    const date = new Date(dateString);

    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTaskColor = (status: number) => {
    switch (status) {
      case 1:
        return '#14B87A';

      case 2:
        return '#F2C61F';

      default:
        return '#F44336';
    }
  };

  const fetchHome = async () => {
    try {
      setLoading(true);

      const response = await getHome();

      if (!response.success) {
        console.log(response.message);
        return;
      }

      console.log('HOME RESPONSE:', response.data);

      const data = response.data.data;

      setHomeData(data);

      const mappedTasks = data.tasks_today.map(
        (item: any) => ({
          id: item.id,

          day: new Date().toLocaleDateString(
            'id-ID',
            {
              weekday: 'short',
            }
          ),

          location: item.location || '-',

          category: item.category?.name || '-',

          date: new Date().getDate().toString(),

          color: getTaskColor(item.status),

          title: item.title,

          time: `${item.start?.slice(0, 5)} - ${item.end?.slice(0, 5)}`,

          done: item.status === 1,
        })
      );

      setTasks(mappedTasks);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

useFocusEffect(
  useCallback(() => {
    fetchHome();
  }, [])
);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#199E76"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.avatar}
          onPress={() =>
            navigation.navigate('Profile' as never)
          }
        >
          <Ionicons
            name="person"
            size={18}
            color="#199E76"
          />
        </TouchableOpacity>

        <View style={styles.location}>
          <Ionicons
            name="location-sharp"
            size={14}
            color="#fff"
          />

          <Text style={styles.locationText}>
            {location}
          </Text>
        </View>

        <TouchableOpacity style={styles.notif}>
          <Ionicons
            name="notifications-outline"
            size={18}
            color="#199E76"
          />
        </TouchableOpacity>
      </View>

      {/* GREETING */}
      <View style={styles.greetingRow}>
        <View>
          <Text style={styles.greeting}>
            {homeData?.greeting ||
              'Selamat Datang'}
            ,
          </Text>

          <Text style={styles.name} numberOfLines={1}>
            {homeData?.user?.name || '-'}
          </Text>
        </View>

        <Text style={styles.date}>
          {new Date().toLocaleDateString(
            'id-ID',
            {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }
          )}
        </Text>
      </View>

      {/* ATTENDANCE */}
      <LinearGradient
        colors={['#199E76', '#AED63B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.attendanceCard}
      >
        <View>
          <Text style={styles.label}>
            Masuk
          </Text>

          <Text style={styles.time}>
            {formatTime(homeData?.check_in)}
          </Text>
        </View>

        <View>
          <Text style={styles.label}>
            Keluar
          </Text>

          <Text style={styles.time}>
            {formatTime(homeData?.check_out)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.checkButton}
          onPress={() => navigation.navigate('Absence' as never)}
        >
          <Text style={styles.checkText}>
            {!homeData?.check_in ? 'Masuk Sekarang' : 'Keluar Sekarang'}
          </Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* SUMMARY */}
      <Text style={styles.sectionTitle}>
        Rekap Data
      </Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Ionicons
            name="shield-checkmark"
            size={34}
            color="#199E76"
          />

          <View style={{ marginLeft: 10 }}>
            <Text style={styles.summaryLabel}>
              Skor Kepatuhan
            </Text>

            <Text style={styles.summaryValue}>
              {homeData?.user?.score || 0}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryItem}>
          <Ionicons
            name="checkbox"
            size={34}
            color="#199E76"
          />

          <View style={{ marginLeft: 10 }}>
            <Text style={styles.summaryLabel}>
              Task Dikerjakan
            </Text>

            <Text style={styles.summaryValue}>
              {homeData?.total_tasks || 0}
            </Text>
          </View>
        </View>
      </View>

      {/* TASK HEADER */}
      <View style={styles.taskHeader}>
        <Text style={styles.sectionTitle}>
          Tugas Hari Ini
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Absence' as never)}
        >
          <Text style={styles.viewAll}>
            Lihat Semua
          </Text>
        </TouchableOpacity>
      </View>

      {/* TASK LIST */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 24,
        }}
      >
        {tasks.length > 0 ? (
          tasks.map(item => (
            <View
              key={item.id}
              style={styles.taskCard}
            >
              <View
                style={[
                  styles.dateBox,
                  {
                    backgroundColor:
                      item.color,
                  },
                ]}
              >
                <Text style={styles.dateDay}>
                  {item.day}
                </Text>

                <Text style={styles.dateNum}>
                  {item.date}
                </Text>
              </View>

              <View
                style={{
                  flex: 1,
                  marginLeft: 12,
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: 16,

                }}
              >
                <Text style={styles.taskTitle}>
                  {item.title}
                </Text>
                  <Text style={styles.taskTime}>
                    {item.category}
                  </Text>
              </View>

              <View
              >

                <TouchableOpacity
                  onPress={() => console.log(item)}
                >
                  <Ionicons
                    name={
                      item.done
                        ? 'checkmark-circle'
                        : 'ellipse-outline'
                    }
                    size={24}
                    color={
                      item.done
                        ? '#199E76'
                        : '#D9D9D9'
                    }
                    style={{
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyWrapper}>
            <Text style={styles.emptyText}>
              Tidak ada tugas hari ini
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 22,

    backgroundColor: '#fff',

    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,

    backgroundColor: '#E9F7F1',

    justifyContent: 'center',
    alignItems: 'center',
  },

  notif: {
    width: 34,
    height: 34,
    borderRadius: 17,

    backgroundColor: '#F2F4F5',

    justifyContent: 'center',
    alignItems: 'center',
  },

  location: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,

    backgroundColor: '#199E76',

    paddingHorizontal: 14,
    paddingVertical: 6,

    borderRadius: 20,
  },

  locationText: {
    color: '#fff',
    fontSize: 12,
  },

  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',

    paddingHorizontal: 18,
    marginTop: 16,
  },

  greeting: {
    fontSize: 16,
    color: '#666',
  },

  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    maxWidth: 200,
  },

  date: {
    fontSize: 13,
    color: '#666',

    maxWidth: 120,

    textAlign: 'right',
  },

  attendanceCard: {
    marginHorizontal: 18,
    marginTop: 14,

    borderRadius: 12,

    padding: 14,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  label: {
    color: '#EAFBF3',
    fontSize: 13,
  },

  time: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },

  checkButton: {
    backgroundColor: '#fff',

    paddingHorizontal: 18,
    paddingVertical: 10,

    borderRadius: 24,
  },

  checkText: {
    color: '#199E76',
    fontWeight: '700',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#199E76',

    marginHorizontal: 18,
    marginTop: 18,
    marginBottom: 12,
  },

  summaryCard: {
    backgroundColor: '#fff',

    marginHorizontal: 18,

    borderRadius: 12,

    padding: 16,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 24,
  },

  summaryItem: {
    flex: 1,

    flexDirection: 'row',
    alignItems: 'center',
  },

  divider: {
    width: 1,
    height: 46,

    backgroundColor: '#199E76',
  },

  summaryLabel: {
    fontSize: 12,
    color: '#888',
  },

  summaryValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#199E76',
  },

  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    marginRight: 18,
  },

  viewAll: {
    color: '#999',
    fontSize: 13,

    marginTop: 8,
  },

  taskCard: {
    backgroundColor: '#fff',

    marginHorizontal: 18,
    marginBottom: 10,

    borderRadius: 12,

    padding: 14,

    flexDirection: 'row',
    alignItems: 'center',
  },

  dateBox: {
    width: 44,
    height: 54,

    borderRadius: 6,

    justifyContent: 'center',
    alignItems: 'center',
  },

  dateDay: {
    color: '#fff',
    fontSize: 12,
  },

  dateNum: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  taskTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    maxWidth: 160,

    lineHeight: 22,
  },

  taskTime: {
    fontSize: 12,
    color: '#888',
  },

  emptyWrapper: {
    alignItems: 'center',
    marginTop: 40,
  },

  emptyText: {
    color: '#999',
    fontSize: 14,
  },
});