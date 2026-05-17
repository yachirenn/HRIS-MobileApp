import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Modal from 'react-native-modal';
import { WithLocalSvg } from 'react-native-svg/css';
import { formatDate, formatTime } from '../utils/dateFormatter';

const DetailAbsensiModal = ({ isVisible, onClose, data }: any) => {
    const [localData, setLocalData] = useState(data);
    const [localTasks, setLocalTasks] = useState<any[]>([])

    useEffect(() => {
        if (data) {
            setLocalData(data);
            setLocalTasks(data.detail.tasks)
        }
    }, [data]);

    return (
        <Modal
            isVisible={isVisible}
            animationOut="slideOutDown"
            backdropOpacity={0}
            useNativeDriver={true}
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', margin: 0 }}>
            <View style={styles.modalContent}>
                <View style={{ flexDirection: 'row', gap: 10, marginBottom: 15 }}>
                    <WithLocalSvg
                        width={16}
                        height={16}
                        asset={require('../../assets/images/svg/absence.svg')}
                        style={styles.myAuto}
                    />
                    <Text style={{ fontSize: 14, color: '#0C513C', fontWeight: '600' }}>{localData?.status_label || 'Detail Absensi'}</Text>
                </View>

                <Text style={{ fontSize: 12, color: '#6C7278', fontWeight: '500', marginBottom: 10 }}>Tanggal</Text>
                <View style={styles.inputBox}>
                    <WithLocalSvg
                        width={16}
                        height={16}
                        asset={require('../../assets/images/svg/date.svg')}
                        style={styles.myAuto}
                    />
                    <Text style={[styles.myAuto, { fontSize: 12, fontWeight: '500', color: '#000000' }]}>{formatDate(localData?.occurred_at) || '-'}</Text>
                </View>

                <Text style={{ fontSize: 12, color: '#6C7278', fontWeight: '500', marginBottom: 10 }}>Pukul</Text>
                <View style={styles.inputBox}>
                    <WithLocalSvg
                        width={16}
                        height={16}
                        asset={require('../../assets/images/svg/timer.svg')}
                        style={styles.myAuto}
                    />
                    <Text style={[styles.myAuto, { fontSize: 12, fontWeight: '500', color: '#000000' }]}>{formatTime(localData?.occurred_at) || '-'} WIB</Text>
                </View>

                <Text style={{ fontSize: 12, color: '#6C7278', fontWeight: '500', marginBottom: 10 }}>Lokasi</Text>
                <View style={[styles.inputBox, styles.addressBox]}>
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <WithLocalSvg
                            width={16}
                            height={16}
                            asset={require('../../assets/images/svg/pointer-green.svg')}
                            style={styles.myAuto}
                        />
                        <Text style={{ fontSize: 12, fontWeight: '500', color: '#000000' }}>Location</Text>
                    </View>
                    <Text style={{ fontSize: 12, color: '#6C7278' }}>
                        {localData?.event === 'check_in' ? localData?.detail?.check_in_address : localData?.detail?.check_out_address}
                    </Text>
                </View>

                {localTasks?.length > 0 &&
                    <View style={{ marginBottom: 20 }}>
                        <Text style={{ fontSize: 12, color: '#6C7278', fontWeight: '500', marginBottom: 10 }}>Tugas</Text>
                        <FlatList
                            data={localTasks}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                return (
                                    <View style={{ flexDirection: 'row', gap: 10 }}>
                                        <WithLocalSvg
                                            width={12}
                                            height={12}
                                            asset={require('../../assets/images/svg/tasks.svg')}
                                            style={styles.myAuto}
                                        />
                                        <Text style={[styles.myAuto, { fontSize: 12, color: '#000000' }]}>{item.title}</Text>
                                    </View>
                                )
                            }}
                            contentContainerStyle={{
                                maxHeight: 100
                            }}
                            ItemSeparatorComponent={() => <View style={{ height: 5 }} />}
                        />
                    </View>
                }

                <TouchableOpacity onPress={onClose}>
                    <LinearGradient
                        colors={['#199E76', '#AED63B']}
                        style={{ padding: 12, borderRadius: 10 }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}>
                        <Text style={{ fontSize: 14, fontWeight: '500', color: '#FFFFFF', textAlign: 'center' }}>
                            Tutup
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 16,
        marginHorizontal: 24
    },
    myAuto: {
        marginTop: 'auto',
        marginBottom: 'auto'
    },
    inputBox: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    addressBox: {
        flexDirection: 'column',
        alignItems: 'flex-start',
    }
});

export default DetailAbsensiModal;