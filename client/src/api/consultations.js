import axiosInstance from './axiosInstance';

export async function getConsultations() {
  const response = await axiosInstance.get('/consultations');
  return response.data.data;
}

export async function getConsultationById(id) {
  const response = await axiosInstance.get(`/consultations/${id}`);
  return response.data.data;
}

export async function getConsultationsByClientId(clientId) {
  const response = await axiosInstance.get(`/consultations/client/${clientId}`);
  return response.data.data;
}

export async function createConsultation(payload) {
  const response = await axiosInstance.post('/consultations', payload);
  return response.data.data;
}

export async function updateConsultation(id, payload) {
  const response = await axiosInstance.put(`/consultations/${id}`, payload);
  return response.data.data;
}

export async function deleteConsultation(id) {
  const response = await axiosInstance.delete(`/consultations/${id}`);
  return response.data;
}