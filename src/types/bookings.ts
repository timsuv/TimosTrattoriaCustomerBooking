export interface AvailableTableResponse {
  tableId: number;
  tableNumber: number;
  capacity: number;
}

// If you want to define and export a type for Date as string:
export interface AvailableTableRequest {
  date: string;
  time: string;
  numberOfGuests: number;
}

export interface CreateBookingRequest {
  bookingDate: string;
  bookingTime: string;
  numberOfGuests: number;
  tableId: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}

export interface BookingResponse {
  bookingId: number;
  bookingDate: string;
  bookingTime: string;
  endTime: string; 
  numberOfGuests: number;
  createdAt : string;
  customerName : string;
  customerEmail: string;
  customerPhone : string;
  tableId : number;
  tableNumber: number;
  tableCapacity: number;
}
export interface Customer {
  name: string;
  phone: string;
  email: string;
}
export interface BookingData{
    customer : Customer;
    date : string;
    time: string;
    numberOfGuests: number;
    selectedTable?: AvailableTableResponse
}
