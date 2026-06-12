import axiosInstance from './axiosInstance';

export async function getClients() {
  const response = await axiosInstance.get('/clients');
  return response.data.data;
}

export async function getClientById(id) {
  const response = await axiosInstance.get(`/clients/${id}`);
  return response.data.data;
}

export async function createClient(payload) {
  const response = await axiosInstance.post('/clients', payload);
  return response.data.data;
}

export async function updateClient(id, payload) {
  const response = await axiosInstance.put(`/clients/${id}`, payload);
  return response.data.data;
}

export async function deleteClient(id) {
  const response = await axiosInstance.delete(`/clients/${id}`);
  return response.data;
}