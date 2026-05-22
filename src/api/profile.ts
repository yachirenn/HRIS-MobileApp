import AsyncStorage from '@react-native-async-storage/async-storage';
import client from './client';

type UpdateProfilePayload = {
  name: string;
  email: string;
  phone?: string;
  photo?: {
    uri: string;
    type: string;
    name: string;
  } | null;
};

export const updateProfile = async ({
  name,
  email,
  phone,
  photo,
}: UpdateProfilePayload) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const formData = new FormData();

    // IMPORTANT:
    // React Native sering bermasalah jika upload file memakai PUT langsung.
    // Laravel mendukung method spoofing memakai _method.
    formData.append('_method', 'PUT');

    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone || '');

    if (photo?.uri) {
      console.log('PHOTO DATA:', photo);

      formData.append('photo', {
        uri: photo.uri,
        type: photo.type || 'image/jpeg',
        name: photo.name || 'photo.jpg',
      } as any);
    }

    console.log('FORM DATA READY');

    const response = await fetch(
      `${client.defaults.baseURL}/member/profile`,
      {
        // gunakan POST + _method PUT
        method: 'POST',

        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,

          // JANGAN tambahkan Content-Type manual
          // biarkan React Native generate boundary multipart otomatis
        },

        body: formData,
      }
    );

    const data = await response.json();

    console.log('UPDATE RESPONSE:', data);

    if (!response.ok) {
      return {
        success: false,
        message:
          data?.message || 'Gagal update profile',
        errors: data?.errors,
      };
    }

    console.log('Profile: remove data from storage', data)
    AsyncStorage.removeItem('profile')

    return {
      success: true,
      message:
        data?.message ||
        'Profil berhasil diperbarui',
      data,
    };
  } catch (error) {
    console.log('UPDATE PROFILE ERROR:', error);

    return {
      success: false,
      message: 'Terjadi kesalahan jaringan',
    };
  }
};

export const getProfile = async () => {
  try {
    // try to get from storage
    const data =
      await AsyncStorage.getItem(
        'profile'
      );

    console.log('Profile: get data from Storage', JSON.parse(data))

    // return data from storage
    if (data) {
      return {
        success: true,
        data: JSON.parse(data),
      };
    }

    const token = await AsyncStorage.getItem('token');

    const res = await client.get('/member/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    });

    console.log('Profile: get data from API', res.data)

    // save data from api to storage
    await AsyncStorage.setItem(
        'profile',
        JSON.stringify(res.data)
      );

    return {
      success: true,
      data: res.data,
    };
  } catch (error: any) {
    console.log('GET MEMBER PROFILE ERROR:', error);

    if (error.response) {
      return {
        success: false,
        message: error.response.data?.message || 'Gagal mengambil profil',
      };
    }

    return {
      success: false,
      message: 'Terjadi kesalahan jaringan',
    };
  }
};

type UpdateEmployeePayload = {
  institution_id: string;
  unit: string;
  position: string;
};

export const updateEmployeeProfile = async ({
  institution_id,
  unit,
  position,
}: UpdateEmployeePayload) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const res = await client.put(
      '/member/profile/employee',
      {
        institution_id,
        unit,
        position,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    );

    console.log('Profile Employee: remove data from storage', res)
    AsyncStorage.removeItem('profile')

    return {
      success: true,
      data: res.data,
      message:
        res.data?.message ||
        'Data pekerjaan berhasil diperbarui',
    };
  } catch (error: any) {
    console.log(
      'UPDATE EMPLOYEE ERROR:',
      error?.response?.data || error
    );

    return {
      success: false,
      message:
        error?.response?.data?.message ||
        'Gagal memperbarui data pekerjaan',
    };
  }
};

type ChangePasswordPayload = {
  old_password: string;
  new_password: string;
  new_password_confirmation: string;
};

export const changePassword = async ({
  old_password,
  new_password,
  new_password_confirmation,
}: ChangePasswordPayload) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const res = await client.post(
      '/member/profile/password',
      {
        old_password,
        new_password,
        new_password_confirmation,
      },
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
      message:
        res.data?.message ||
        'Password berhasil diperbarui',
    };
  } catch (error: any) {
    console.log(
      'CHANGE PASSWORD ERROR:',
      error?.response?.data || error
    );

    return {
      success: false,
      message:
        error?.response?.data?.message ||
        'Gagal mengganti password',
    };
  }
};

type UpdateNotificationPayload = {
  attendance_reminders: boolean;
  fraud_alerts: boolean;
  certificate_updates: boolean;
};

export const getNotificationSettings = async () => {
  try {
    const token = await AsyncStorage.getItem('token');

    const res = await client.get(
      '/member/profile/notifications',
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    );

    return {
      success: true,
      data: res.data?.data,
    };
  } catch (error: any) {
    console.log(
      'GET NOTIFICATION SETTINGS ERROR:',
      error?.response?.data || error
    );

    return {
      success: false,
      message:
        error?.response?.data?.message ||
        'Gagal mengambil preferensi notifikasi',
    };
  }
};

export const updateNotificationSettings =
  async ({
    attendance_reminders,
    fraud_alerts,
    certificate_updates,
  }: UpdateNotificationPayload) => {
    try {
      const token = await AsyncStorage.getItem(
        'token'
      );

      const res = await client.put(
        '/member/profile/notifications',
        {
          attendance_reminders,
          fraud_alerts,
          certificate_updates,
        },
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
        message:
          res.data?.message ||
          'Preferensi notifikasi diperbarui',
      };
    } catch (error: any) {
      console.log(
        'UPDATE NOTIFICATION SETTINGS ERROR:',
        error?.response?.data || error
      );

      return {
        success: false,
        message:
          error?.response?.data?.message ||
          'Gagal memperbarui notifikasi',
      };
    }
  };