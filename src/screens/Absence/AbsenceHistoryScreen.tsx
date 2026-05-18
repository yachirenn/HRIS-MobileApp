import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParams } from "../../navigation/AppStack";
import { SafeAreaView } from "react-native-safe-area-context";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useEffect, useState } from "react";
import { WithLocalSvg } from "react-native-svg/css";
import LinearGradient from "react-native-linear-gradient";
import DetailAbsensiModal from "../../components/CheckinModal";
import axios from "axios";
import { formatDate, formatTime } from "../../utils/dateFormatter";
import AsyncStorage from '@react-native-async-storage/async-storage';
import client from '../../api/client';
import Ionicons from "@react-native-vector-icons/ionicons";

type Props = NativeStackScreenProps<AppStackParams, 'AbsenceHistory'>;

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTHS_FULL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

export default function AbsenceHistoryScreen({ navigation }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedData, setSelectedData] = useState(null)
    const [modalDetail, setModalDetail] = useState<Boolean>(false)
    const [totalIzin, setTotalIzin] = useState(0)
    const [totalMasuk, setTotalMasuk] = useState(0)
    const [absenceData, setAbsenceData] = useState<any[]>([])

    const currentDate = new Date();
    const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth());
    const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());
    const [viewYear, setViewYear] = useState(currentDate.getFullYear());

    const handlePrevYear = () => setViewYear((prev) => prev - 1);
    const handleNextYear = () => setViewYear((prev) => prev + 1);

    const handleSelectMonth = (index: number) => {
        setSelectedMonth(index);
        setSelectedYear(viewYear);
        getAbsenceHistory({ month: index + 1, year: viewYear })
        setIsOpen(false);
    };

    useEffect(() => {
        getAbsenceHistory({ month: selectedMonth + 1, year: viewYear })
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
                        "Authorization": `Bearer ${token}`,
                        'Accept': 'application/json',
                    },
                }
            );

            const data = response.data.data
            setTotalIzin(data.total_izin)
            setTotalMasuk(data.total_masuk)
            setAbsenceData(data.attendances)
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
                        Riwayat Absensi
                    </Text>
                </View>
            </View>
            <TouchableOpacity
                style={styles.inputBox}
                activeOpacity={0.7}
                onPress={() => {
                    setViewYear(selectedYear);
                    setIsOpen(!isOpen);
                }}>
                <WithLocalSvg
                    width={16}
                    height={16}
                    asset={require('../../../assets/images/svg/date-grey.svg')}
                    style={styles.myAuto}
                />
                <Text style={{ fontSize: 12, color: '#6C7278' }}>
                    {MONTHS_FULL[selectedMonth]} {selectedYear}
                </Text>
            </TouchableOpacity>

            {isOpen && (
                <View style={styles.pickerBox}>
                    <View style={styles.yearHeader}>
                        <TouchableOpacity style={styles.arrowButton} onPress={handlePrevYear}>
                            <Text style={styles.arrowText}>{'<'}</Text>
                        </TouchableOpacity>

                        <Text style={{ fontSize: 15, color: '#000000' }}>{viewYear}</Text>

                        <TouchableOpacity style={styles.arrowButton} onPress={handleNextYear}>
                            <Text style={styles.arrowText}>{'>'}</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.monthGrid}>
                        {MONTHS_SHORT.map((month, index) => {
                            const isSelected = selectedMonth === index && selectedYear === viewYear;
                            return (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => handleSelectMonth(index)}
                                    style={[
                                        styles.monthItem,
                                        isSelected && styles.monthItemActive
                                    ]}
                                >
                                    <Text style={[
                                        styles.monthText,
                                        isSelected && styles.monthTextActive
                                    ]}>
                                        {month}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            )}

            <View style={{ flexDirection: 'row', gap: 10, marginVertical: 20 }}>
                <View style={{ flex: 1 }}>
                    <LinearGradient
                        colors={['#199E76', '#AED63B']}
                        style={{ padding: 14, borderRadius: 10 }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}>
                        <Text style={{ fontSize: 14, color: '#FFFFFF' }}>
                            Total Masuk
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 5, marginTop: 20 }}>
                            <Text style={{ fontSize: 24, color: '#FFFFFF' }}>
                                {totalMasuk}
                            </Text>
                            <Text style={{ fontSize: 16, color: '#FFFFFF', marginBottom: 3 }}>
                                Hari
                            </Text>
                        </View>
                    </LinearGradient>
                </View>
                <View style={{ flex: 1 }}>
                    <LinearGradient
                        colors={['#D0A61D', '#EFC928']}
                        style={{ padding: 14, borderRadius: 10 }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}>
                        <Text style={{ fontSize: 14, color: '#FFFFFF' }}>
                            Izin
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 5, marginTop: 20 }}>
                            <Text style={{ fontSize: 24, color: '#FFFFFF' }}>
                                {totalIzin}
                            </Text>
                            <Text style={{ fontSize: 16, color: '#FFFFFF', marginBottom: 3 }}>
                                Hari
                            </Text>
                        </View>
                    </LinearGradient>
                </View>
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
                                {item.status_label}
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
    );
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
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#6C7278',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#FFFFFF',
        gap: 10
    },
    pickerBox: {
        position: 'absolute',
        top: 70,
        left: 24,
        right: 24,
        zIndex: 1000,
        elevation: 5,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#6C7278',
        borderRadius: 8,
        padding: 16,
        backgroundColor: '#FFFFFF',
    },
    yearHeader: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        gap: 30,
    },
    arrowButton: {
        backgroundColor: 'rgba(25, 158, 118, 0.5)',
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrowText: {
        color: '#199E76',
        fontWeight: 'bold',
        fontSize: 16,
    },
    monthGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 15,
    },
    monthItem: {
        width: '16%',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 6,
        backgroundColor: 'transparent',
    },
    monthItemActive: {
        backgroundColor: '#199E76',
    },
    monthText: {
        fontSize: 13,
        color: '#000000'
    },
    monthTextActive: {
        color: '#FFFFFF',
    },
});