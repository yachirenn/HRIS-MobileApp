import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import { WithLocalSvg } from 'react-native-svg/css'; // Jika pakai SVG untuk ikon

const DetailAbsensiModal = ({ isVisible, onClose, data }: any) => {
    return (
        <Modal
            isVisible={isVisible}
            onBackdropPress={onClose}
            animationOut="zoomOut"
            backdropOpacity={0.5}
        >
            <View style={styles.modalContent}>
                <View style={styles.headerRow}>
                    <Text style={styles.headerTitle}>Masuk</Text>
                </View>

                <Text style={styles.label}>Tanggal</Text>
                <View style={styles.inputBox}>
                    <Text style={styles.inputText}>10 April 2026</Text>
                </View>

                <Text style={styles.label}>Pukul</Text>
                <View style={styles.inputBox}>
                    <Text style={styles.inputText}>08.50 WIB</Text>
                </View>

                <Text style={styles.label}>Lokasi</Text>
                <View style={[styles.inputBox, styles.addressBox]}>
                    <Text style={styles.locationName}>JCH by Coding Collective</Text>
                    <Text style={styles.addressText}>
                        Jl. Patih Singoranu, Sorosutan, Kec. Umbulharjo, Kota Yogyakarta...
                    </Text>
                </View>

                <TouchableOpacity style={styles.buttonTutup} onPress={onClose}>
                    <Text style={styles.buttonText}>Tutup</Text>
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
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#6C7278',
        marginLeft: 8,
    },
    label: {
        fontSize: 14,
        color: '#9CA3AF',
        marginBottom: 6,
    },
    inputBox: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
    },
    inputText: {
        fontSize: 15,
        color: '#1F2937',
        fontWeight: '600',
    },
    addressBox: {
        flexDirection: 'column',
        alignItems: 'flex-start',
    },
    locationName: {
        fontWeight: '700',
        color: '#374151',
        marginBottom: 4,
    },
    addressText: {
        fontSize: 13,
        color: '#6B7280',
        lineHeight: 18,
    },
    buttonTutup: {
        backgroundColor: '#34A853', // Sesuaikan gradient hijau kamu
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontWeight: '700',
        fontSize: 16,
    },
});

export default DetailAbsensiModal;