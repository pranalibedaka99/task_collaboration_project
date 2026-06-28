import axiosInstance from './axiosConfig';

export const usersAPI = {
  getAllUsers: async () => {
    // FIX: Add /api/v1 prefix
    const response = await axiosInstance.get('/api/v1/users/users/');
    return response.data;
  },

  getUserById: async (userId) => {
    // FIX: Add /api/v1 prefix
    const response = await axiosInstance.get(`/api/v1/users/user/${userId}`);
    return response.data;
  },

  updateUserRole: async (userId, role) => {
    // FIX: Add /api/v1 prefix
    const response = await axiosInstance.patch(`/api/v1/users/user/${userId}/role`, { role });
    return response.data;
  },

  deleteUser: async (userId) => {
    // FIX: Add /api/v1 prefix
    const response = await axiosInstance.delete(`/api/v1/users/user/${userId}`);
    return response.data;
  }
};