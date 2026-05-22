import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppStackParams } from "../../navigation/AppStack";
import { ActivityIndicator, Alert, Image, PermissionsAndroid, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { WithLocalSvg } from "react-native-svg/css";
import LinearGradient from "react-native-linear-gradient";
import { useEffect, useState } from "react";
import Geolocation from 'react-native-geolocation-service';
import ReactNativeBlobUtil from "react-native-blob-util";
import { BASE_URL } from '../../api/client';
import AsyncStorage from "@react-native-async-storage/async-storage";

type Props = NativeStackScreenProps<AppStackParams, 'ConfirmAbsence'>;

export default function ConfrimAbsenceScreen({ route, navigation }: Props) {
    const { type, photoPath } = route.params
    const [loading, setLoading] = useState(false)
    const [isFetch, setIsFetch] = useState(false)
    const [currentTime, setCurrentTime] = useState('')
    const [coordinate, setCoordinate] = useState<any>({
        latitude: 0,
        longitude: 0
    })
    const [address, setAddress] = useState({
        name: '',
        display_name: '',
    });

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
        const updateTime = () => {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            setCurrentTime(`${hours}:${minutes}`);
        };

        updateTime();
        const timer = setInterval(updateTime, 1000);

        getAddress();

        return () => clearInterval(timer);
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
                console.log(position.mocked)
                const { latitude, longitude } = position.coords;
                setCoordinate({
                    latitude: latitude,
                    longitude: longitude
                })
                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
                        { headers: { 'User-Agent': 'HRISCodingCollective-App' } }
                    );
                    const data = await response.json();
                    setAddress({
                        name: data.name,
                        display_name: data.display_name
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

    const submitAttendanceData = async () => {
        setIsFetch(true);
        try {
            const purePath = photoPath.replace('file://', '');
            const token = await AsyncStorage.getItem('token');
            console.log(token)
            console.log(BASE_URL)
            const response = await ReactNativeBlobUtil.fetch(
                'POST',
                `${BASE_URL}/member/attendance/${type === 'masuk' ? 'clock-in' : 'clock-out'}`,
                {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
                [
                    {
                        name: 'selfie',
                        filename: 'selfie_attendance.jpg',
                        type: 'image/jpeg',
                        data: ReactNativeBlobUtil.wrap(purePath)
                    },
                    { name: 'latitude', data: String(coordinate.latitude) },
                    { name: 'longitude', data: String(coordinate.longitude) },
                    { name: 'biometric_status', data: 'verified' },
                    { name: 'fake_gps_detected', data: '' },
                    { name: 'address', data: address.display_name }
                ]
            );
            if (response.respInfo.status >= 200 && response.respInfo.status < 300) {
                const responseData = JSON.parse(response.data)
                navigation.replace('SuccessAbsence', {
                    type: type,
                    data: responseData.data
                });
            }
        } catch (error) {
            console.error('Attendance failed:', error);
        } finally {
            setIsFetch(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flex: 3, backgroundColor: '#000', overflow: 'hidden' }}>
                <Image
                    source={{ uri: photoPath }}
                    style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
                />
                <View style={StyleSheet.absoluteFill}>
                    <View style={{ flex: 1 }}>
                        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)' }} />
                        <View style={{ flexDirection: 'row', height: 340 }}>
                            <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)' }} />
                            <View style={{ width: 240, backgroundColor: 'transparent' }} />

                            <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)' }} />
                        </View>
                        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)' }} />
                    </View>
                    <View
                        style={[StyleSheet.absoluteFill, { justifyContent: 'center', alignItems: 'center' }]}
                        pointerEvents="none">
                        <View style={{ width: 280, height: 380, position: 'relative' }}>
                            <View style={{
                                position: 'absolute', top: 0, left: 0, width: 40, height: 40,
                                borderTopWidth: 1, borderLeftWidth: 1, borderColor: '#FFFFFF', borderTopLeftRadius: 24
                            }} />
                            <View style={{
                                position: 'absolute', top: 0, right: 0, width: 40, height: 40,
                                borderTopWidth: 1, borderRightWidth: 1, borderColor: '#FFFFFF', borderTopRightRadius: 24
                            }} />
                            <View style={{
                                position: 'absolute', bottom: 0, left: 0, width: 40, height: 40,
                                borderBottomWidth: 1, borderLeftWidth: 1, borderColor: '#FFFFFF', borderBottomLeftRadius: 24
                            }} />
                            <View style={{
                                position: 'absolute', bottom: 0, right: 0, width: 40, height: 40,
                                borderBottomWidth: 1, borderRightWidth: 1, borderColor: '#FFFFFF', borderBottomRightRadius: 24
                            }} />
                        </View>
                    </View>

                </View>
            </View>

            <View style={{
                flex: 2,
                zIndex: 1,
                marginTop: -20,
                backgroundColor: '#FFFFFF',
                borderTopRightRadius: 24,
                borderTopLeftRadius: 24,
                padding: 30
            }}>
                <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
                    <WithLocalSvg
                        width={16}
                        height={16}
                        asset={require('../../../assets/images/svg/absence.svg')}
                        style={styles.myAuto}
                    />
                    <Text style={{ fontSize: 16, color: '#0C513C', fontWeight: '500', textTransform: 'capitalize' }}>
                        {type}
                    </Text>
                </View>
                <View style={{
                    flexDirection: 'row',
                    gap: 10,
                    marginBottom: 15,
                    paddingHorizontal: 20,
                    paddingVertical: 10,
                    borderWidth: 1,
                    borderColor: '#B7B7B7',
                    borderRadius: 10
                }}>
                    <WithLocalSvg
                        width={18}
                        height={18}
                        asset={require('../../../assets/images/svg/timer.svg')}
                        style={styles.myAuto}
                    />
                    <Text style={{ fontSize: 16, color: '#000000', fontWeight: '500' }}>
                        {currentTime ? currentTime : '-'}
                    </Text>
                </View>
                <View style={{
                    marginBottom: 20,
                    paddingHorizontal: 20,
                    paddingVertical: 12,
                    borderWidth: 1,
                    borderColor: '#B7B7B7',
                    borderRadius: 10
                }}>
                    <View style={{
                        flexDirection: 'row',
                        gap: 10,
                        marginBottom: 10
                    }}>
                        <WithLocalSvg
                            width={20}
                            height={20}
                            asset={require('../../../assets/images/svg/pointer-green.svg')}
                            style={styles.myAuto}
                        />
                        <Text style={{ flex: 1, fontSize: 16, color: '#000000', fontWeight: '500' }}>
                            {!loading && address.name ? address.name : 'Location'}
                        </Text>
                    </View>
                    {!loading && address.display_name ? (
                        <Text
                            numberOfLines={3}
                            ellipsizeMode="tail" style={{
                                fontSize: 12, color: '#6C7278', lineHeight: 18, minHeight: 40
                            }}>
                            {address.display_name}
                        </Text>
                    ) : (
                        <View style={{ width: '100%', paddingBottom: 20 }}>
                            <ActivityIndicator style={{ alignSelf: 'center' }} />
                        </View>
                    )}
                </View>
                <TouchableOpacity style={{ flex: 1 }}
                    disabled={isFetch}
                    onPress={() => submitAttendanceData()}>
                    <LinearGradient
                        colors={['#199E76', '#AED63B']}
                        style={{ padding: 12, borderRadius: 10 }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}>
                        {isFetch ?
                            <View style={{ width: '100%' }}>
                                <ActivityIndicator color={'#FFFFFF'} style={{ alignSelf: 'center' }} />
                            </View>
                            :
                            <Text style={{ fontSize: 18, fontWeight: '500', color: '#FFFFFF', textAlign: 'center' }}>
                                Kirim
                            </Text>
                        }
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',

    },
    myAuto: {
        marginTop: 'auto',
        marginBottom: 'auto'
    }
});