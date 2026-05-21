import AsyncStorage from '@react-native-async-storage/async-storage';
import client from './client';

type Params = {
  search?: string;
  period_start?: string;
  period_end?: string;
};

export const getCertificates = async ({
  search = '',
  period_start = '',
  period_end = '',
}: Params = {}) => {
  try {
    const token = await AsyncStorage.getItem(
      'token',
    );

    const response = await client.get(
      '/member/certificates',
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },

        params: {
          search,
          period_start,
          period_end,
        },
      },
    );

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    console.log(
      'GET CERTIFICATE ERROR:',
      error,
    );

    return {
      success: false,
      message:
        error.response?.data?.message ||
        'Gagal mengambil sertifikat',
    };
  }
};