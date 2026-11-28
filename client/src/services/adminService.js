import { api } from '../lib/api';

export const adminService = {
  // Appointment Requests
  getAllAppointmentRequests: async () => {
    const response = await api.get('/admin/appointment-requests');
    return response.data;
  },
  
  updateAppointmentStatus: async (id, status) => {
    const response = await api.patch(`/admin/appointment-requests/${id}/status`, { status });
    return response.data;
  },
  
  updateAppointmentNotes: async (id, adminNotes) => {
    const response = await api.patch(`/admin/appointment-requests/${id}/notes`, { adminNotes });
    return response.data;
  },

  // Doctors
  getAllDoctors: async () => {
    const response = await api.get('/admin/doctors');
    return response.data;
  },

  updateDoctorStatus: async (id, isActive) => {
    const response = await api.patch(`/admin/doctors/${id}/status`, { isActive });
    return response.data;
  },

  createDoctor: async (doctorData) => {
    const response = await api.post('/admin/doctors', doctorData);
    return response.data;
  },

  // Hospitals
  getAllHospitals: async () => {
    const response = await api.get('/admin/hospitals');
    return response.data;
  },

  updateHospitalStatus: async (id, isActive) => {
    const response = await api.patch(`/admin/hospitals/${id}/status`, { isActive });
    return response.data;
  },

  createHospital: async (hospitalData) => {
    const response = await api.post('/admin/hospitals', hospitalData);
    return response.data;
  },

  // Specialities
  getAllSpecialities: async () => {
    const response = await api.get('/admin/specialities');
    return response.data;
  },

  createSpeciality: async (specialityData) => {
    const response = await api.post('/admin/specialities', specialityData);
    return response.data;
  },
};
