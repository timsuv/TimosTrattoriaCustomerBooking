<template>
  <div class="min-h-screen bg-gray-50">
    <!-- header -->
    <div class="bg-green-800 text-white py-8">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl font-bold mb-3">🍝 Book Your Table</h1>
        <p className="text-xl">Reserve your spot at Timo's Trattoria</p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-8">
      <!-- progress steps -->
      <div class="flex justify-center mb-8">
        <div class="flex items-center space-x-4">
          <div v-for="(step, index) in steps.slice(0, 4)" :key="index" class="flex items-center">
            <div
              :class="[
                'flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm',
                currentStep === index
                  ? 'bg-green-800 text-white'
                  : currentStep > index
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-300 text-gray-600',
              ]"
            >
              {{ currentStep > index ? "✓" : index + 1 }}
            </div>

            <span
              :class="[
                'ml-2 text-sm font-medium',
                currentStep >= index ? 'text-green-800' : 'text-gray-500',
              ]"
            >
              {{ step }}
            </span>

            <div
              v-if="index < 3"
              :class="['w-12 h-1 mx-4', currentStep > index ? 'bg-green-600' : 'bg-gray-300']"
            ></div>
          </div>
        </div>
      </div>

      <!-- step Content -->
      <div class="max-w-2xl mx-auto">
        <!-- Step 1: Customer Info -->
        <CustomerInfo v-if="currentStep === 0" v-model="bookingData.customer" @next="nextStep" />

        <!-- step 2: date & time -->
        <SelectDateTime
          v-if="currentStep === 1"
          v-model:date="bookingData.date"
          v-model:time="bookingData.time"
          v-model:number-of-guests="bookingData.numberOfGuests"
          @back="previousStep"
          @next="loadAvailableTables"
        />

        <!-- step 3: table selection -->
        <TableSelection
          v-if="currentStep === 2"
          :available-tables="availableTables"
          :loading="tablesLoading"
          :error="tablesError"
          v-model:selected-table="bookingData.selectedTable"
          @back="previousStep"
          @next="nextStep"
          @retry="loadAvailableTables"
        />

        <!-- step 4: confirmation -->
        <div v-if="currentStep === 3" class="bg-white border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 class="text-2xl font-bold text-gray-800 mb-6">Confirm Your Booking</h3>

          <div class="space-y-6">
            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="text-lg font-semibold text-gray-800 mb-3">
                <i class="bi bi-person-circle mr-2"></i>Customer Information
              </h4>
              <div class="space-y-1 text-gray-600">
                <p><strong>Name:</strong> {{ bookingData.customer.name }}</p>
                <p><strong>Phone:</strong> {{ bookingData.customer.phone }}</p>
                <p><strong>Email:</strong> {{ bookingData.customer.email }}</p>
              </div>
            </div>

            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="text-lg font-semibold text-gray-800 mb-3">
                <i class="bi bi-calendar-check mr-2"></i>Reservation Details
              </h4>
              <div class="space-y-1 text-gray-600">
                <p><strong>Date:</strong> {{ formatDate(bookingData.date) }}</p>
                <p><strong>Time:</strong> {{ bookingData.time }}</p>
                <p><strong>Guests:</strong> {{ bookingData.numberOfGuests }}</p>
                <p>
                  <strong>Table:</strong> {{ bookingData.selectedTable?.tableNumber }} (Capacity:
                  {{ bookingData.selectedTable?.capacity }})
                </p>
              </div>
            </div>
          </div>

          <div class="flex justify-between pt-6">
            <button type="button" class="btn-back" @click="previousStep">
              <i class="bi bi-arrow-left mr-2"></i>Back
            </button>
            <button
              type="button"
              @click="submitBooking"
              :disabled="isSubmitting"
              :class="[
                'px-6 py-3 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 transform flex items-center justify-center cursor-pointer',
                isSubmitting
                  ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
                  : 'bg-green-800 text-white hover:bg-green-700 hover:-translate-y-0.5 focus:ring-green-500',
              ]"
            >
              <template v-if="isSubmitting">
                <!-- spinner -->
                <div
                  class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                ></div>
                Creating Booking...
              </template>
              <template v-else>
                <i class="bi bi-check-circle mr-2"></i>
                Confirm Booking
              </template>
            </button>
          </div>
        </div>

        <!-- success message -->
        <div
          v-if="currentStep === 4"
          class="bg-white border border-gray-200 rounded-lg p-8 shadow-sm text-center"
        >
          <div class="text-6xl mb-4">🎉</div>
          <h3 class="text-3xl font-bold text-green-800 mb-6">Booking Confirmed!</h3>

          <div v-if="createdBooking" class="bg-green-50 rounded-lg p-6 mb-6">
            <div class="space-y-2 text-gray-700">
              <p><strong>Booking ID:</strong> {{ createdBooking.bookingId }}</p>
              <p><strong>Table:</strong> {{ createdBooking.tableNumber }}</p>
              <p>
                <strong>Date & Time:</strong> {{ formatDate(createdBooking.bookingDate) }} at
                {{ createdBooking.bookingTime }}
              </p>
            </div>
          </div>
          <p class="text-gray-600 mb-6">
            Thank you for choosing Timo's Trattoria! We look forward to serving you🍕
          </p>
          <button @click="resetForm" class="btn-continue">
            <i class="bi bi-plus-circle mr-2"></i>Make Another Booking
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { bookingApi } from "@/services/api";
import type {
  BookingData,
  AvailableTableResponse,
  AvailableTableRequest,
  CreateBookingRequest,
  BookingResponse,
} from "@/types/bookings";
import CustomerInfo from "./CustomerInfo.vue";
import SelectDateTime from "./SelectDateTime.vue";
import TableSelection from "./TableSelection.vue";


const currentStep = ref(0);
const isSubmitting = ref(false);
const availableTables = ref<AvailableTableResponse[]>([]);
const tablesLoading = ref(false);
const tablesError = ref<string | null>(null);
const createdBooking = ref<BookingResponse | null>(null);

const steps = ["Your Info", "Date & Time", "Select Table", "Confirm", "Complete"];

const bookingData = reactive<BookingData>({
  customer: {
    name: "",
    phone: "",
    email: "",
  },
  date: "",
  time: "",
  numberOfGuests: 0,
  selectedTable: undefined,
});

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++;
  }
};

const previousStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
  }
};

const loadAvailableTables = async () => {
  tablesLoading.value = true;
  tablesError.value = null;
  availableTables.value = [];

  if (currentStep.value !== 2) {
    nextStep();
  }

  try {
    const request: AvailableTableRequest = {
      date: bookingData.date,
      time: bookingData.time,
      numberOfGuests: bookingData.numberOfGuests,
    };

    availableTables.value = await bookingApi.getAvailableTables(request);
  } catch (error) {
    console.error("Error loading available tables:", error);
    tablesError.value = "Failed to load available tables. Please try again.";
  } finally {
    tablesLoading.value = false;
  }
};

const submitBooking = async () => {
  if (!bookingData.selectedTable) return;

  isSubmitting.value = true;

  try {
    const request: CreateBookingRequest = {
      bookingDate: bookingData.date,
      bookingTime: bookingData.time,
      numberOfGuests: bookingData.numberOfGuests,
      tableId: bookingData.selectedTable.tableId,
      customerName: bookingData.customer.name,
      customerPhone: bookingData.customer.phone,
      customerEmail: bookingData.customer.email,
    };

    createdBooking.value = await bookingApi.createBooking(request);
    nextStep();
  } catch (error) {
    console.error("Error creating booking:", error);
    alert("Failed to create booking. Please try again.");
  } finally {
    isSubmitting.value = false;
  }
};

const resetForm = () => {
  currentStep.value = 0;
  bookingData.customer = { name: "", phone: "", email: "" };
  bookingData.date = "";
  bookingData.time = "";
  bookingData.numberOfGuests = 0;
  bookingData.selectedTable = undefined;
  availableTables.value = [];
  createdBooking.value = null;
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
</script>
