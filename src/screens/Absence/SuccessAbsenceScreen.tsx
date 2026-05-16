import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParams } from "../../navigation/AppStack";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Images } from "../../../assets/assets";
import LinearGradient from "react-native-linear-gradient";
import { formatTime } from "../../utils/dateFormatter";

type Props = NativeStackScreenProps<AppStackParams, 'SuccessAbsence'>;

export default function SuccessAbsenceScreen({ route, navigation }: Props) {
    const { type, data } = route.params;

    console.log(data)
    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'center' }}>
                <Image
                    source={Images.loginLogo}
                    style={{ width: 32, height: 31 }}
                />
                <Text style={[styles.myAuto, { fontSize: 15, color: '#09382A', fontWeight: '600' }]}>
                    SATU INTEGRITAS
                </Text>
            </View>
            <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <Image
                    source={Images.absenceSuccess}
                    style={{ width: 135, height: 135, marginBottom: 30 }}
                />
                <Text style={{ fontSize: 24, color: '#156B51', fontWeight: '600', marginBottom: 10 }}>
                    {type === 'masuk' ? 'Presensi Berhasil' : 'Presensi Keluar Berhasil'}
                </Text>
                <Text style={{ fontSize: 15, color: '#6C7278', marginBottom: 10 }}>
                    {type === 'masuk' ? 'Kehadiran anda telah tercatat pada pukul:' : 'Anda tercatat keluar pada pukul:'}
                </Text>
                <Text style={{ fontSize: 15, color: '#156B51', fontWeight: '700' }}>
                    {formatTime(type === 'masuk' ? data.check_in : data.check_out)}
                </Text>
            </View>
            <View style={{ marginTop: 'auto' }}>
                <TouchableOpacity
                    style={{ marginBottom: 10 }}
                    onPress={() => navigation.replace('Absence')}>
                    <LinearGradient
                        colors={['#199E76', '#AED63B']}
                        style={{ padding: 14, borderRadius: 10 }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}>
                        <Text style={{ fontSize: 16, color: '#FFFFFF', fontWeight: '500', textAlign: 'center' }}>
                            Kembali ke Beranda
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity
                    style={{ padding: 14, borderRadius: 10, borderWidth: 1, borderColor: '#0C513C' }}
                    onPressIn={() => { type === 'masuk' ? navigation.navigate('AbsenceHistory') : navigation.navigate('AddTask', { data: data }) }}    >
                    <Text style={{ fontSize: 16, color: '#0C513C', fontWeight: '500', textAlign: 'center' }}>
                        {type === 'masuk' ? 'Lihat Riwayat Kehadiran' : 'Kumpulkan Tugas'}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F6F6',
        padding: 24,
    },
    myAuto: {
        marginTop: 'auto',
        marginBottom: 'auto'
    }
})