import client from './client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import { Platform } from 'react-native';

type RegisterPayload = {
  name: string;
  nik: string;
  email: string;
  password: string;
  password_confirmation: string;
  fcm_token: string;
};

export const register = async (payload: RegisterPayload) => {
  try {
    const requestBody = {
      ...payload,
      device: {
        device_id: await DeviceInfo.getUniqueId(),
        device_type: Platform.OS,
        device_name: await DeviceInfo.getDeviceName(),
        device_brand: DeviceInfo.getBrand(),
        device_model: DeviceInfo.getModel(),
        os_version: DeviceInfo.getSystemVersion(),
        app_version: DeviceInfo.getVersion(),
        locale: 'id_ID',
        ip_address: '',
        user_agent: '',
        last_used_at: new Date().toISOString(),
        is_active: true,
      },
    };

    const res = await client.post(
      '/member/auth/register',
      requestBody
    );

    return {
      success: true,
      data: res.data,
    };
  } catch (error: any) {
    console.log('API ERROR:', error);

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


export const resendOtp = async () => {
  try {
    const token = await AsyncStorage.getItem('authtoken');

    const res = await client.post(
      '/member/auth/login/resend-otp',
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    );

    return {
      success: true,
      message: res.data?.message || 'OTP berhasil dikirim ulang',
      data: res.data,
    };
    } catch (error: any) {
      console.log('API ERROR:', error);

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

export const verifyOtp = async (otp: string) => {
  try {
    const token = await AsyncStorage.getItem('authtoken');

    const res = await client.post(
      '/member/auth/login/otp',
      { otp },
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
      message: res.data?.message || 'OTP berhasil diverifikasi',
    };
    } catch (error: any) {
      console.log('API ERROR:', error);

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


type LoginPayload = {
  nik: string;
  password: string;
  fcm_token: string;
};

export const loginMember = async ({
  nik,
  password,
  fcm_token,
}: LoginPayload) => {
  try {
    const payload = {
      nik,
      password,
      fcm_token,
      device: {
        device_id: await DeviceInfo.getUniqueId(),
        device_type: Platform.OS,
        device_name: await DeviceInfo.getDeviceName(),
        device_brand: DeviceInfo.getBrand(),
        device_model: DeviceInfo.getModel(),
        os_version: DeviceInfo.getSystemVersion(),
        app_version: DeviceInfo.getVersion(),
        locale: 'id_ID',
        ip_address: '',
        user_agent: '',
        last_used_at: new Date().toISOString(),
        is_active: true,
      },
    };

    console.log('Login payload:', payload);

    const res = await client.post('/member/auth/login', payload);

    return {
      success: true,
      data: res.data,
      message: res.data?.message,
    };
    } catch (error: any) {
      console.log('API ERROR:', error);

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

export const logoutMember = async () => {
  try {
    const token = await AsyncStorage.getItem('token');

    const res = await client.post(
      '/member/auth/logout',
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    );

    return {
      success: true,
      message: res.data?.message || 'Logout berhasil',
    };
  } catch (error: any) {
    console.log('LOGOUT ERROR:', error);

    return {
      success: false,
      message: 'Gagal logout dari server',
    };
  }
};