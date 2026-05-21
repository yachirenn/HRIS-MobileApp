import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ToastAndroid,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';
import ReactNativeBlobUtil from 'react-native-blob-util';

type Props = {
  visible: boolean;
  data: any;
  onClose: () => void;
};

export default function CertificateModal({
  visible,
  data,
  onClose,
}: Props) {
  const [downloading, setDownloading] =
    useState(false);

  const formatDate = (
    date: string,
  ) => {
    if (!date) return '';

    return new Date(
      date,
    ).toLocaleDateString(
      'id-ID',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      },
    );
  };

  const downloadCertificate =
    async () => {
      try {
        if (!data?.url_preview) {
          ToastAndroid.show(
            'Preview belum tersedia',
            ToastAndroid.SHORT,
          );
          return;
        }

        setDownloading(true);

        const fileName = `certificate_${Date.now()}.jpg`;

        const path =
          `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${fileName}`;

        await ReactNativeBlobUtil.config(
          {
            fileCache: true,

            addAndroidDownloads:
              {
                useDownloadManager: true,
                notification: true,
                title:
                  data?.name ||
                  'Certificate',
                description:
                  'Mengunduh sertifikat',
                path,
                mediaScannable: true,
              },
          },
        ).fetch(
          'GET',
          data.url_preview,
        );

        ToastAndroid.show(
          'Sertifikat berhasil diunduh',
          ToastAndroid.SHORT,
        );
      } catch (error) {
        console.log(
          'DOWNLOAD ERROR:',
          error,
        );

        ToastAndroid.show(
          'Gagal mengunduh sertifikat',
          ToastAndroid.SHORT,
        );
      } finally {
        setDownloading(false);
      }
    };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          
          {/* CLOSE */}
          <TouchableOpacity
            style={
              styles.closeButton
            }
            onPress={onClose}
          >
            <Ionicons
              name="close"
              size={22}
              color="#666"
            />
          </TouchableOpacity>

          {/* TITLE */}
          <Text style={styles.title}>
            {data?.name ||
              '-'}
          </Text>

          {/* DATE */}
          <Text style={styles.date}>
            {formatDate(
              data?.period_start,
            )}
            {' - '}
            {formatDate(
              data?.period_end,
            )}
          </Text>

          {/* IMAGE */}

          {data?.url_preview ? (
            <Image
              source={{
                uri: data.url_preview,
              }}
              style={
                styles.image
              }
              resizeMode="contain"
            />
          ) : (
            <View
              style={
                styles.preview
              }
            >
              <Ionicons
                name="document-outline"
                size={50}
                color="#999"
              />

              <Text
                style={
                  styles.previewText
                }
              >
                Preview belum
                tersedia
              </Text>
            </View>
          )}

          {/* DOWNLOAD */}

          <TouchableOpacity
            onPress={
              downloadCertificate
            }
            disabled={
              downloading ||
              !data?.url_preview
            }
          >
            <LinearGradient
              colors={[
                '#199E76',
                '#AED63B',
              ]}
              style={[
                styles.button,
                (!data?.url_preview ||
                  downloading) && {
                  opacity: 0.6,
                },
              ]}
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                {downloading
                  ? 'Mengunduh...'
                  : 'Ekspor'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles =
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor:
        'rgba(0,0,0,0.45)',
      justifyContent:
        'center',
      alignItems:
        'center',
      padding: 24,
    },

    container: {
      width: '100%',
      backgroundColor:
        '#FFF',
      borderRadius: 20,
      padding: 20,
    },

    closeButton: {
      position: 'absolute',
      right: 15,
      top: 15,
      zIndex: 10,
    },

    title: {
      fontSize: 18,
      fontWeight: '700',
      color: '#454652',
      maxWidth: 250,
    },

    date: {
      marginTop: 5,
      color: '#999',
      fontSize: 12,
    },

    preview: {
      marginTop: 20,
      height: 280,
      borderRadius: 12,
      backgroundColor:
        '#F4F4F4',
      justifyContent:
        'center',
      alignItems:
        'center',
    },

    previewText: {
      marginTop: 10,
      color: '#999',
      fontSize: 13,
    },

    image: {
      width: '100%',
      height: 280,
      marginTop: 20,
      borderRadius: 12,
      backgroundColor:
        '#F4F4F4',
    },

    button: {
      marginTop: 20,
      height: 48,
      borderRadius: 12,
      justifyContent:
        'center',
      alignItems:
        'center',
    },

    buttonText: {
      color: '#FFF',
      fontWeight: '700',
      fontSize: 15,
    },
  });