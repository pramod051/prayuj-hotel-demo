import api from './api';

export const bookingService = {
  createBooking: (data) => api.post('/bookings', data),
  getUserBookings: () => api.get('/bookings/my-bookings'),
  getBookingById: (id) => api.get(`/bookings/${id}`),
  cancelBooking: (id) => api.put(`/bookings/${id}/cancel`),
  getAllBookings: (params) => api.get('/bookings', { params }),
  updateBookingStatus: (id, status) => api.put(`/bookings/${id}/status`, { status }),
};
