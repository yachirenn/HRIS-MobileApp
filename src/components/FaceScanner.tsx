import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, NativeModules, StyleSheet } from 'react-native';

const { LivenessScanner } = NativeModules;

interface FaceScannerProps {
    onPhotoCaptured: (photoUri: string) => void;
}

export const FaceScanner: React.FC<FaceScannerProps> = ({ onPhotoCaptured }) => {
    const [localUri, setLocalUri] = useState<string | null>(null);

    const handleStartScan = async () => {
        try {
            console.log("Membuka kamera native...");
            const resultPath = await LivenessScanner.startScan();

            // Tampilkan foto di komponen ini
            setLocalUri(resultPath);

            // Lempar hasil fotonya ke Layar Induk
            onPhotoCaptured(resultPath);

        } catch (error) {
            console.warn("Proses dibatalkan atau error: ", error);
        }
    };

    return (
        <View style={styles.container}>
            {localUri ? (
                <Image source={{ uri: localUri }} style={styles.previewImage} />
            ) : (
                <View style={styles.placeholder}>
                    <Text style={{ color: 'white' }}>Belum ada foto</Text>
                </View>
            )}

            <TouchableOpacity style={styles.button} onPress={handleStartScan}>
                <Text style={styles.buttonText}>Mulai Deteksi Wajah</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20
    },
    previewImage: {
        width: 250,
        height: 350,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: '#00FF00'
    },
    placeholder: {
        width: 250,
        height: 350,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20
    },
    button: {
        marginTop: 30,
        paddingVertical: 15,
        paddingHorizontal: 30,
        backgroundColor: '#00FF00',
        borderRadius: 30
    },
    buttonText: {
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold'
    }
});