<template>
  <div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
    <h3 class="text-2xl font-bold text-gray-800 mb-6">Select Date & Time</h3>
    <form @submit.prevent="handleNext" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-2">
          <label for="date" class="block text-sm font-semibold text-gray-700">
            <i class="bi bi-calendar-date mr-2"></i>Date *</label
          >
          <input
            id="date"
            type="date"
            class="input-form"
            v-model="localDate"
            :min="minDate"
            required
          />
        </div>

        <div class="space-y-2">
          <label for="time" class="block text-sm font-semibold text-gray-700">
            <i class="bi bi-clock mr-2"></i> Time *</label
          >

          <select id="time" v-model="localTime" required class="input-form">
            <option value="">Select a time</option>
            <option
              v-for="timeSlot in availableTimeSlots"
              :key="timeSlot"
              :value="timeSlot"
              class=""
            >
              {{ timeSlot }}
            </option>
          </select>
          <small class="text-gray-500">Booking hours: 11:00-23:00</small>
        </div>

        <div class="space-y-2">
          <label for="guests">Number of Guests *</label>
          <select class="input-form" id="guests" v-model.number="localGuests" required>
            <option v-for="n in 20" :key="n" :value="n">
              {{ n }} {{ n === 1 ? "guest" : "guests" }}
            </option>
          </select>
          <small class="text-gray-500"
            >Maximum 20 guests per booking, call for bigger reservation</small
          >
        </div>
      </div>

      <div class="flex justify-between pt-4">
        <button
          type="button"
          class="btn-back"
          @click="$emit('back')"
        > <i class="bi bi-arrow-left mr-2"></i>
          Back
        </button>
        <button type="submit" class="btn-continue"><i class="bi bi-search mr-2"></i>Find Tables</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";

const props = defineProps<{
  date: string;
  time: string;
  numberOfGuests: number;
}>();



const emit = defineEmits<{
  "update:date": [date: string];
  "update:time": [time: string];
  "update:numberOfGuests": [guests: number];
  back: [];
  next: [];
}>();

const localDate = ref(props.date);
const localTime = ref(props.time);
const localGuests = ref(props.numberOfGuests);

const availableTimeSlots = computed(() => {
  const slots = [];
  for (let hour = 11; hour <= 23; hour++) {
    for (const minute of [0, 30]) {
      const timeString = `${hour.toString().padStart(2, "0")}:${minute
        .toString()
        .padStart(2, "0")}`;
      slots.push(timeString);
    }
  }
  return slots;
});

const minDate = computed(() => {
  return new Date().toISOString().split("T")[0];
});

watch(localDate, (newValue) => emit("update:date", newValue));
watch(localTime, (newValue) => emit("update:time", newValue));
watch(localGuests, (newValue) => emit("update:numberOfGuests", newValue));

const handleNext = () => {
  emit("next");
};
</script>
