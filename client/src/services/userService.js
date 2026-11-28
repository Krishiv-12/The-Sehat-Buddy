import { api } from '../lib/api';

export const userService = {
  createAppointmentRequest: async (data) => {
    const response = await api.post('/user/appointment-requests', data);
    return response.data;
  },

  getMyRequests: async () => {
    const response = await api.get('/user/appointment-requests');
    return response.data;
  },

  cancelRequest: async (id) => {
    const response = await api.patch(`/user/appointment-requests/${id}/cancel`);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/user/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/user/profile', profileData);
    return response.data;
  },
};
