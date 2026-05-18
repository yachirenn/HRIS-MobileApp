import AsyncStorage from '@react-native-async-storage/async-storage';

import client from './client';

export const getHome = async () => {
  try {
    const token = await AsyncStorage.getItem('token');

    const res = await client.get(
      '/member/home',
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    );

    return {
      success: true,
      data: res.data,
    };
  } catch (error: any) {
    console.log('HOME API ERROR:', error);

    if (error.response) {
      return {
        success: false,
        message:
          error.response.data?.message ||
          'Terjadi kesalahan dari server',
      };
    }

    if (error.code === 'ECONNABORTED') {
      return {
        success: false,
        message: 'Request timeout, coba lagi.',
      };
    }

    if (error.message?.includes('Network Error')) {
      return {
        success: false,
        message: 'Koneksi internet bermasalah.',
      };
    }

    return {
      success: false,
      message: 'Gagal terhubung ke server.',
    };
  }
};