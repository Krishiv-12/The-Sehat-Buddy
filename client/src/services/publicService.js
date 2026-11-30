import { api } from '../lib/api';

let cachedSpecialities = null;
let specialitiesPromise = null;

export const publicService = {
  // Silent warm-up ping to wake backend (e.g., Render free tier cold start)
  warmUp: () => {
    api.get('/health').catch(() => {});
  },

  // Specialities (cached in memory per session)
  getSpecialities: async () => {
    if (cachedSpecialities) return cachedSpecialities;
    if (!specialitiesPromise) {
      specialitiesPromise = api
        .get('/specialities')
        .then((response) => {
          cachedSpecialities = response.data;
          return cachedSpecialities;
        })
        .catch((err) => {
          specialitiesPromise = null;
          throw err;
        });
    }
    return specialitiesPromise;
  },

  // Doctors
  getDoctors: async (params = {}) => {
    // params can include: search, speciality, page, limit
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/doctors?${queryString}`);
    return response.data;
  },

  getDoctorById: async (id) => {
    const response = await api.get(`/doctors/${id}`);
    return response.data;
  },
  
  // Hospitals
  getHospitals: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/hospitals?${queryString}`);
    return response.data;
  },

  getHospitalById: async (id) => {
    const response = await api.get(`/hospitals/${id}`);
    return response.data;
  },

  // Lab Tests
  getLabTests: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/lab-tests?${queryString}`);
    return response.data;
  },

  getLabTestById: async (id) => {
    const response = await api.get(`/lab-tests/${id}`);
    return response.data;
  },
  
  // Surgeries
  getSurgeries: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/surgeries?${queryString}`);
    return response.data;
  },

  getSurgeryById: async (id) => {
    const response = await api.get(`/surgeries/${id}`);
    return response.data;
  },

  // Health Content
  getHealthContent: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/health-content?${queryString}`);
    return response.data;
  },

  getHealthContentBySlug: async (slug) => {
    const response = await api.get(`/health-content/${slug}`);
    return response.data;
  },

  // Care Services
  getCareServices: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/care-services?${queryString}`);
    return response.data;
  },

  getCareServiceBySlug: async (slug) => {
    const response = await api.get(`/care-services/${slug}`);
    return response.data;
  },
};
