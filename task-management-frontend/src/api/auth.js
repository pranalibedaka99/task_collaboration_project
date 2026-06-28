import axiosInstance from './axiosConfig';

export const authAPI = {
  login: async (email, password) => {
    const response = await axiosInstance.post('/api/v1/auth/login', {
      email,
      password
    });
    
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('refresh_token', response.data.refresh_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  },

  signup: async (userData) => {
    // IMPORTANT: Your backend service expects "password" field, not "password_hash"
    const signupData = {
      username: userData.username,
      email: userData.email,
      password_hash: userData.password_hash, // Transform to "password"
      role: userData.role
    };
    
    console.log('Sending signup data:', signupData);
    
    try {
      const response = await axiosInstance.post('/api/v1/auth/signup', signupData);
      return response.data;
    } catch (error) {
      console.error('Signup API error details:');
      console.error('URL:', error.config?.url);
      console.error('Method:', error.config?.method);
      console.error('Data:', error.config?.data);
      console.error('Response:', error.response?.data);
      console.error('Status:', error.response?.status);
      throw error;
    }
  },

  logout: async () => {
    try {
      await axiosInstance.get('/api/v1/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
    }
  },

  getCurrentUser: async () => {
    const response = await axiosInstance.get('/api/v1/auth/me');
    return response.data;
  },

  requestPasswordReset: async (email) => {
    const response = await axiosInstance.post('/api/v1/auth/pasword-reset', { email });
    return response.data;
  },

  resetPassword: async (token, passwords) => {
    const response = await axiosInstance.post(`/api/v1/auth/password-reset-confirm/${token}`, passwords);
    return response.data;
  },

  verifyEmail: async (token) => {
    const response = await axiosInstance.get(`/api/v1/auth/verify/${token}`);
    return response.data;
  },
  requestPasswordReset: async (email) => {
    // Note: Your backend has typo "pasword-reset" instead of "password-reset"
    const response = await axiosInstance.post('/api/v1/auth/pasword-reset', { email });
    return response.data;
  },

  resetPassword: async (token, passwords) => {
    const response = await axiosInstance.post(
      `/api/v1/auth/password-reset-confirm/${token}`,
      passwords
    );
    return response.data;
  }
};