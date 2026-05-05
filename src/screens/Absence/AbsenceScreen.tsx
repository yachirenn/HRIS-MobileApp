import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { WithLocalSvg } from 'react-native-svg/css';
import { AppStackParams } from '../../navigation/AppStack';
import { Images } from '../../../assets/assets';

type Props = NativeStackScreenProps<AppStackParams, 'Absence'>;

const data: any[] = [
    {
        "id": 1,
        "attendance_summary": {
            "day": "Tuesday",
            "date": "08 April 2026",
            "clock_in": "08:00",
            "clock_out": "16:00",
            "compliance_score": 97
        },
        "tasks": [
            {
                "id": 101,
                "title": "Desain Website",
                "is_completed": true
            },
            {
                "id": 102,
                "title": "Slicing UI",
                "is_completed": true
            },
            {
                "id": 103,
                "title": "Membuat UI Halaman Kontrak",
                "is_completed": true
            }
        ]
    },
    {
        "id": 2,
        "attendance_summary": {
            "day": "Wednesday",
            "date": "09 April 2026",
            "clock_in": "08:15",
            "clock_out": "17:00",
            "compliance_score": 90
        },
        "tasks": [
            {
                "id": 201,
                "title": "Integrasi API Geolocation",
                "is_completed": true
            },
            {
                "id": 202,
                "title": "Fixing Bug Background Gradient",
                "is_completed": false
            }
        ]
    },
    {
        "id": 3,
        "attendance_summary": {
            "day": "Thursday",
            "date": "10 April 2026",
            "clock_in": "07:50",
            "clock_out": "16:10",
            "compliance_score": 100
        },
        "tasks": [
            {
                "id": 301,
                "title": "Setup Liveness Detection",
                "is_completed": false
            },
            {
                "id": 302,
                "title": "Meeting Progress Report",
                "is_completed": true
            }
        ]
    }
]

const AbsenceList = ({ data }: any) => {
    return (
        <LinearGradient
            colors={['#199E76', '#AED63B']}
            style={{ flex: 1, padding: 16, borderRadius: 16 }}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}>
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                    <View style={{ paddingVertical: 8, paddingHorizontal: 16, backgroundColor: 'white', borderRadius: 12, height: 70, width: 70 }}>
                        <Text style={{ fontSize: 17, fontWeight: 500, textAlign: 'center', color: '#454652' }}>
                            {data.attendance_summary.day.substring(0, 3)}
                        </Text>
                        <Text style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', color: '#454652', marginTop: 'auto' }}>
                            {data.attendance_summary.date.substring(0, 2)}
                        </Text>
                    </View>
                    <View style={styles.myAuto}>
                        <Text style={{ fontSize: 12, fontWeight: 500, textAlign: 'center', color: 'white', marginBottom: 5 }}>
                            Clock In
                        </Text>
                        <Text style={{ fontSize: 16, fontWeight: 700, textAlign: 'center', color: 'white' }}>
                            {data.attendance_summary.clock_in}
                        </Text>
                    </View>
                    <View style={{
                        width: 2,
                        height: '100%',
                        backgroundColor: 'white',
                    }} />
                    <View style={styles.myAuto}>
                        <Text style={{ fontSize: 12, fontWeight: 500, textAlign: 'center', color: 'white', marginBottom: 5 }}>
                            Clock Out
                        </Text>
                        <Text style={{ fontSize: 16, fontWeight: 700, textAlign: 'center', color: 'white' }}>
                            {data.attendance_summary.clock_out}
                        </Text>
                    </View>
                </View>
                <View style={[styles.myAuto, { paddingVertical: 8, paddingHorizontal: 10, backgroundColor: 'white', borderRadius: 12, height: 62, flex: 1 }]}>
                    <Text style={{ fontSize: 10, textAlign: 'center', fontWeight: '500', color: '#B7B7B7' }}>
                        Skor Kepatuhan
                    </Text>
                    <Text style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', color: '#199E76', marginTop: 'auto' }}>
                        {data.attendance_summary.compliance_score}
                    </Text>
                </View>
            </View>
            <View style={{ paddingVertical: 12, paddingHorizontal: 16, backgroundColor: 'white', borderRadius: 12, }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: 'black', marginBottom: 12 }}>
                    Daftar Tugas
                </Text>
                {data.tasks.map((task: any, index: number) => (
                    <View key={task.id}>
                        <View style={{ flexDirection: 'row', gap: 10 }}>
                            <WithLocalSvg
                                width={16}
                                height={16}
                                asset={require('../../../assets/images/svg/circle-check.svg')}
                                style={styles.myAuto}
                            />
                            <Text style={[styles.myAuto, { fontSize: 12, color: 'black' }]}>
                                {task.title}
                            </Text>
                        </View>
                        {index < data.tasks.length - 1 && (
                            <View style={{ height: 1, backgroundColor: '#D9D9D9', marginVertical: 10 }} />
                        )}
                    </View>
                ))}
            </View>
        </LinearGradient>
    )
}

export default function AbsenceScreen({ navigation }: Props) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
                <TouchableOpacity
                    style={{ flex: 1 }}
                    onPress={() => navigation.navigate('Checkin')}>
                    <ImageBackground
                        source={Images.bgCheckin}
                        resizeMode="cover"
                        style={{ padding: 16, height: 120 }}
                        imageStyle={{ borderRadius: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ color: 'white', fontSize: 20, fontWeight: '600' }}>
                                Clock In
                            </Text>
                            <WithLocalSvg
                                width={24}
                                height={24}
                                asset={require('../../../assets/images/svg/check-in.svg')}
                                style={styles.myAuto}
                            />
                        </View>
                        <Text style={{ color: 'white', fontSize: 32, fontWeight: '600', marginTop: 'auto' }}>
                            08:00
                        </Text>
                    </ImageBackground>
                </TouchableOpacity>
                <TouchableOpacity style={{ flex: 1 }}>
                    <ImageBackground
                        source={Images.bgCheckOut}
                        resizeMode="cover"
                        style={{ padding: 16, height: 120 }}
                        imageStyle={{ borderRadius: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ color: 'white', fontSize: 20, fontWeight: '600' }}>
                                Clock Out
                            </Text>
                            <WithLocalSvg
                                width={24}
                                height={24}
                                asset={require('../../../assets/images/svg/check-out.svg')}
                                style={styles.myAuto}
                            />
                        </View>
                        <Text style={{ color: 'white', fontSize: 32, fontWeight: '600', marginTop: 'auto' }}>
                            16:00
                        </Text>
                    </ImageBackground>
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
                <TouchableOpacity style={{
                    flex: 1,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: '#D9D9D9',
                    borderRadius: 10,
                    backgroundColor: 'rgba(174, 214, 59, 0.25)',
                    height: 120
                }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ color: '#454652', fontSize: 20, fontWeight: '600' }}>
                            Tugas
                        </Text>
                        <WithLocalSvg
                            width={24}
                            height={24}
                            asset={require('../../../assets/images/svg/tugas.svg')}
                            style={styles.myAuto}
                        />
                    </View>
                    <Text style={{ color: '#454652', fontSize: 14, marginTop: 'auto' }}>
                        Lihat Detail
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={{
                    flex: 1,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: '#D9D9D9',
                    borderRadius: 10,
                    backgroundColor: 'rgba(239, 203, 40, 0.25)',
                    height: 120
                }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ color: '#454652', fontSize: 20, fontWeight: '600' }}>
                            Izin
                        </Text>
                        <WithLocalSvg
                            width={24}
                            height={24}
                            asset={require('../../../assets/images/svg/izin.svg')}
                            style={styles.myAuto}
                        />
                    </View>
                    <Text style={{ color: '#454652', fontSize: 14, marginTop: 'auto' }}>
                        Buat Izin
                    </Text>
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 24 }}>
                <Text style={{ fontSize: 16, color: '#199E76', fontWeight: '900' }}>
                    Riwayat Absensi
                </Text>
                <TouchableOpacity style={styles.myAuto}>
                    <Text style={{ fontSize: 14, color: '#5B5959' }}>
                        Lihat Semua
                    </Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={data}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) =>
                    <AbsenceList data={item} />
                }
                ListEmptyComponent={() => (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <WithLocalSvg width='100' height='80' asset={require('../../../assets/images/svg/empty.svg')} style={{ marginBottom: 12 }} />
                        <Text style={{ fontSize: 12, color: '#6C7278', textAlign: 'center' }}>
                            Belum ada riwayat absensi.
                        </Text>
                    </View>
                )}
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingBottom: 16
                }}
                ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
            />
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