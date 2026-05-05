import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppStackParams } from "../../navigation/AppStack";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Images } from "../../../assets/assets";
import { WithLocalSvg } from "react-native-svg/css";

type Props = NativeStackScreenProps<AppStackParams, 'Checkin'>;

const data: any[] = [
    {
        "id": 1,
        "date": "10/04/2026",
        "time": "18:00",
        "type": "Keluar"
    },
    {
        "id": 2,
        "date": "10/04/2026",
        "time": "08:50",
        "type": "Masuk"
    },
    {
        "id": 3,
        "date": "09/04/2026",
        "time": "18:05",
        "type": "Keluar"
    },
    {
        "id": 4,
        "date": "09/04/2026",
        "time": "09:00",
        "type": "Masuk"
    }
]

export default function CheckInScreen({ navigation }: Props) {

    const DetailCheckinModal = () => {

    }

    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity style={{ alignSelf: 'center', marginBottom: 15 }}>
                <Image
                    source={Images.buttonMasuk}
                    style={{ width: 236, height: 236 }}
                />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'center' }}>
                <WithLocalSvg
                    width={9}
                    height={13}
                    asset={require('../../../assets/images/svg/pointer.svg')}
                    style={styles.myAuto}
                />
                <Text style={{ fontSize: 13, color: '#6C7278' }}>
                    Sorosutan, Yogyakarta
                </Text>
            </View>
            <View style={{ marginVertical: 20, flexDirection: 'row', justifyContent: 'space-between', gap: 10, backgroundColor: 'white', borderRadius: 8, padding: 15 }}>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Masuk
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: 500, textAlign: 'center' }}>
                        08:50
                    </Text>
                </View>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Keluar
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: 500, textAlign: 'center' }}>
                        --:--
                    </Text>
                </View>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Total
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: 500, textAlign: 'center' }}>
                        --:--
                    </Text>
                </View>
                <View>
                    <Text style={{ fontSize: 14, color: '#6C7278', textAlign: 'center', marginBottom: 5 }}>
                        Kepatuhan
                    </Text>
                    <Text style={{ fontSize: 20, color: '#199E76', fontWeight: 500, textAlign: 'center' }}>
                        --:--
                    </Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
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
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 13, color: '#6C7278', fontWeight: '500' }}>
                            {item.date}
                        </Text>
                        <Text style={{ fontSize: 13, color: '#6C7278', fontWeight: '500' }}>
                            {item.time}
                        </Text>
                        <Text style={{ fontSize: 13, color: '#6C7278', fontWeight: '500' }}>
                            {item.type}
                        </Text>
                        <TouchableOpacity style={{ paddingStart: 12 }}>
                            <WithLocalSvg
                                width={8}
                                height={13}
                                asset={require('../../../assets/images/svg/arrow-right.svg')}
                                style={styles.myAuto}
                            />
                        </TouchableOpacity>
                    </View>
                }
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
                    marginBottom: 16,
                    backgroundColor: 'white',
                    borderRadius: 8
                }}
                ItemSeparatorComponent={() => (
                    <View style={{ paddingVertical: 16, justifyContent: 'center' }}>
                        <View style={{ height: 1, backgroundColor: '#6C7278' }} />
                    </View>
                )}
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