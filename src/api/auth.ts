import client from './client';

type RegisterPayload = {
  nik: string;
  email: string;
  password: string;
  password_confirmation: string;
};

export const register = async (payload: RegisterPayload) => {
  try {
    const res = await client.post('/member/auth/register', payload);

    return {
      success: true,
      data: res.data,
    };
  } catch (error: any) {
    if (error.response) {
      return {
        success: false,
        message:
          error.response.data?.message ||
          'Terjadi kesalahan dari server',
      };
    }

    return {
      success: false,
      message: 'Tidak dapat terhubung ke server',
    };
  }
};