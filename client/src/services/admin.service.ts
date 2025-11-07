import api from './api';

export const getListings = () => {
  return api.get('/admin/listings');
};

export const validateListing = (id) => {
  return api.post(`/admin/validate/${id}`);
};

export const rejectListing = (id) => {
  return api.post(`/admin/reject/${id}`);
};
