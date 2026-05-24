import axios from "axios";

const API = "http://localhost:5000/api/bookings";

export const getBookings = () => axios.get(API);

export const updateBookingStatus = (id, status) =>
  axios.put(`${API}/${id}/status`, { status });

export const deleteBooking = (id) =>
  axios.delete(`${API}/${id}`);