import axiosInstance from './axiosConfig';

export const tasksAPI = {
  getAllTasks: async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.assignee) params.append('assignee', filters.assignee);

    const response = await axiosInstance.post(`/api/v1/tasks/all?${params.toString()}`);
    return response.data;
  },

  getTaskById: async (taskId) => {
    const response = await axiosInstance.get(`/api/v1/tasks/${taskId}`);
    return response.data;
  },

  createTask: async (taskData) => {
    const response = await axiosInstance.post('/api/v1/tasks/create_task', taskData);
    return response.data;
  },

  updateTask: async (taskId, taskData) => {
    console.log('Updating task:', taskId, 'with data:', taskData);
    
    // Send task_uid as query parameter, taskData in body
    const response = await axiosInstance.post(
      `/api/v1/tasks/update_task?task_uid=${taskId}`,
      taskData
    );
    return response.data;
  },


  deleteTask: async (taskId) => {
    console.log('Delete API called with taskId:', taskId);
    console.log('TaskId type:', typeof taskId);

    try {
      const response = await axiosInstance.delete(`/api/v1/tasks/delete_task?task_uid=${taskId}`);

      console.log('Delete API response:', response.data);
      return response.data;
    } catch (error) {
      // console.error('Delete API error details:');
      // console.error('URL:', error.config?.url);
      // console.error('Method:', error.config?.method);
      // console.error('Data sent:', error.config?.data);
      // console.error('Headers:', error.config?.headers);
      // console.error('Response status:', error.response?.status);
      // console.error('Response data:', error.response?.data);
      throw error;
    }
  }
};