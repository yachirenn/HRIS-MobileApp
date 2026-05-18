import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppStackParams } from "../../navigation/AppStack";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View, NativeModules, Platform, PermissionsAndroid, Alert, ActivityIndicator } from "react-native";
import { Images } from "../../../assets/assets";
import { WithLocalSvg } from "react-native-svg/css";
import React, { useEffect, useState } from "react";
import DetailAbsensiModal from "../../components/CheckinModal";
import Geolocation from 'react-native-geolocation-service';
import AsyncStorage from '@react-native-async-storage/async-storage';
import client from '../../api/client';
import { formatDate, formatTime } from "../../utils/dateFormatter";
import Ionicons from "@react-native-vector-icons/ionicons";

const { LivenessScanner } = NativeModules;

type Props = NativeStackScreenProps<AppStackParams, 'Checkin'>;

export default function CheckInScreen({ navigation }: Props) {
    const [loading, setLoading] = useState(false);
    const [selectedData, setSelectedData] = useState(null)
    const [absenceToday, setAbsenceToday] = useState<any>()
    const [absenceData, setAbsenceData] = useState<any[]>([])
    const [modalDetail, setModalDetail] = useState<Boolean>(false)
    const [address, setAddress] = useState({
        village: '',
        city: '',
    });

    const currentDate = new Date();

    const handleStartScan = async () => {
        try {
            console.log("Membuka kamera native...");
            const resultPath = await LivenessScanner.startScan();
            navigation.navigate('ConfirmAbsence', {
                type: 'masuk',
                photoPath: resultPath
            });

        } catch (error) {
            console.warn("Proses dibatalkan atau error: ", error);
        } finally {

        }
    };

    const requestPermissions = async () => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    }

    useEffect(() => {
        getAddress()
    }, [])

    const getAddress = async () => {
        setLoading(true);
        const hasPermission = await requestPermissions();

        if (!hasPermission) {
            Alert.alert('Gagal', 'Izin lokasi dibutuhkan.');
            setLoading(false);
            return;
        }

        if (Platform.OS === 'ios') {
            Geolocation.requestAuthorization('whenInUse');
        }

        Geolocation.getCurrentPosition(
            async (position) => {
                if (position.mocked) {
                    Alert.alert('Peringatan', 'Fake GPS terdeteksi! Absensi ditolak.');
                    setLoading(false);
                    return;
                }
                const { latitude, longitude } = position.coords;
                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
                        { headers: { 'User-Agent': 'PeyneX-App' } }
                    );
                    const data = await response.json();
                    setAddress({
                        village: data.address.village,
                        city: data.address.city
                    })
                } catch (err) {
                    Alert.alert('Error', 'Gagal memuat nama jalan.');
                } finally {
                    setLoading(false);
                }
            },
            (error) => {
                Alert.alert('Error GPS', error.message);
                setLoading(false);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    }

    useEffect(() => {
        getAbsenceHistory({ month: currentDate.getMonth() + 1, year: currentDate.getFullYear() })
    }, [])

    const getAbsenceHistory = async ({ month, year }: any) => {
        try {
            const token = await AsyncStorage.getItem('token');

            const response = await client.get(
                '/member/attendance',
                {
                    params: {
                        month: String(month).padStart(2, '0') + '-' + year
                    },
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json',
                    },
                }

            );
            const data = response.data.data
            setAbsenceData(data.attendances)
            setAbsenceToday(data.attendance_today)
            console.log(data.attendances)
            return response.data;


        } catch (error: any) {
            if (error.response) {
                console.error('Server error during attendance:', error.response.data);
            } else if (error.request) {
                console.error('Network Error (No Response):', error.request);
            } else {
                console.error('Error:', error.message);
            }
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={{
                flexDirection: 'row',
                paddingVertical: 30,
                alignItems: 'center',
                position: 'relative',
                width: '100%'
            }}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ zIndex: 1 }} >
                    <Ionicons name="arrow-back" size={22} color="#199E76" />
                </TouchableOpacity>

                <View style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Text style={{ fontSize: 18, color: '#199E76', fontWeight: '600' }}>
                        Absensi Masuk
                    </Text>
                </View>
            </View>
            <TouchableOpacity
                style={{ alignSelf: 'center', marginBottom: 15 }}
                onPress={handleStartScan}
                activeOpacity={0.8}
            >
                <Image
                    source={Images.buttonMasuk}
                    style={{ width: 236, height: 236 }}
                />
            </TouchableOpacity>
            {loading ?
                <ActivityIndicator />
                :
                <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'center' }}>
                    <WithLocalSvg
                        width={9}
                        height={13}
                        asset={require('../../../assets/images/svg/pointer.svg')}
                        style={styles.myAuto}
                    />
                    <Text style={{ fontSize: 13, color: '#6C7278' }}>
                        {address.village}, {address.city}
                    </Text>
                </View>
            }
            <View style={{ marginVertical: 20, flexDirection: 'row', justifyContent: 'space-between', gap: 10, backgroundColor: 'white', borderRadius: 8, padding: 15 }}>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Masuk
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: '500', textAlign: 'center' }}>
                        {formatTime(absenceToday?.check_in)}
                    </Text>
                </View>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Keluar
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: '500', textAlign: 'center' }}>
                        {formatTime(absenceToday?.check_out)}
                    </Text>
                </View>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Total
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: '500', textAlign: 'center' }}>
                        {absenceToday?.total_work}
                    </Text>
                </View>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Kepatuhan
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: '500', textAlign: 'center' }}>
                        {absenceToday?.compliance_score}
                    </Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
                <Text style={{ fontSize: 16, color: '#199E76', fontWeight: '900' }}>
                    Riwayat Absensi
                </Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate('AbsenceHistory')}
                    style={styles.myAuto}>
                    <Text style={{ fontSize: 14, color: '#5B5959' }}>
                        Lihat Semua
                    </Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={absenceData}
                keyExtractor={(item, index) => `${item.attendance_id}-${index}`}
                renderItem={({ item }) => {
                    return (
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ fontSize: 13, color: '#6C7278', fontWeight: '500' }}>
                                {formatDate(item?.occurred_at)}
                            </Text>
                            <Text style={{ fontSize: 13, color: '#6C7278', fontWeight: '500' }}>
                                {formatTime(item?.occurred_at)}
                            </Text>
                            <Text style={{ fontSize: 13, color: '#6C7278', fontWeight: '500' }}>
                                {item?.status_label}
                            </Text>
                            <TouchableOpacity
                                onPress={() => {
                                    setModalDetail(true)
                                    setSelectedData(item)
                                }}
                                style={{ paddingStart: 12 }}>
                                <WithLocalSvg
                                    width={8}
                                    height={13}
                                    asset={require('../../../assets/images/svg/arrow-right.svg')}
                                    style={styles.myAuto}
                                />
                            </TouchableOpacity>
                        </View>)
                }}
                style={{
                    marginBottom: 20,
                }}
                ListEmptyComponent={() => (
                    <View style={{ paddingVertical: 50, justifyContent: 'center', alignItems: 'center' }}>
                        <WithLocalSvg width='100' height='80' asset={require('../../../assets/images/svg/empty.svg')} style={{ marginBottom: 12 }} />
                        <Text style={{ fontSize: 12, color: '#6C7278', textAlign: 'center' }}>
                            Belum ada riwayat absensi.
                        </Text>
                    </View>
                )}
                contentContainerStyle={{
                    padding: 16,
                    backgroundColor: 'white',
                    borderRadius: 8
                }}
                ItemSeparatorComponent={() => (
                    <View style={{ paddingVertical: 16, justifyContent: 'center' }}>
                        <View style={{ height: 1, backgroundColor: '#6C7278' }} />
                    </View>
                )}
            />
            <DetailAbsensiModal
                isVisible={modalDetail}
                onClose={() => setModalDetail(false)}
                onModalHide={() => setSelectedData(null)}
                data={selectedData} />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F6F6',
        paddingHorizontal: 24,
    },
    myAuto: {
        marginTop: 'auto',
        marginBottom: 'auto'
    }
})