import type {
  AvailableTableRequest,
  AvailableTableResponse,
  BookingResponse,
  CreateBookingRequest,
} from "@/types/bookings";
import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7189/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const bookingApi = {
  getAvailableTables: (request: AvailableTableRequest): Promise<AvailableTableResponse[]> =>
    api.post("bookings/available", request).then((response) => response.data),

  createBooking: (bookingData: CreateBookingRequest): Promise<BookingResponse> =>
    api.post("/bookings", bookingData).then((response) => response.data),
};
