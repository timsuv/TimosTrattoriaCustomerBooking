<template>
  <div class="bg-white border border-gray-200 rounded-lg p-6 shadown-sm">
    <h3 class="text-2xl font-bold text-gray-800 mb-4">Select Your Table</h3>

    <div v-if="loading" class="bg-white border border-gray-200 rounden-lg p-8 shadow-sm">
      <div class="text-center">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800 mx-auto mb-4"
        ></div>
        <p class="text-gray-600">Finding available tables...</p>
      </div>
    </div>

    <div v-else-if="error" class="bg-white borrder-gray-200 rounded-lg p-8 shadow-sm">
      <div class="text-center">
        <div class="text-6xl mb-4">⚠️</div>
        <p class="text-red-600 mb-4">{{ error }}</p>
        <button @click="$emit('retry')" class="btn-back">Try Again</button>
      </div>
    </div>

    <div
      v-else-if="!availableTables || availableTables.length === 0"
      class="bg-white border border-gray-200 rounded-lg p-8 shadow-sm"
    >
      <div class="text-center">
        <div class="text-6xl mb-4">📅</div>
        <p class="text-gray-600 mb-4">No tables available for the selected date and time.</p>
        <button @click="$emit('back')" class="btn-back">Choose Different Time</button>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      <div
        v-for="table in availableTables"
        :class="[
          'cursor-pointer border-2 rounded-lg p-6 text-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg',
          selectedTableId === table.tableId
            ? 'border-green-800 bg-green-50 shadow-md'
            : 'border-gray-200 bg-white hover:border-green-400',
        ]"
        :key="table.tableId"
        @click="selectTable(table)"
      >
        <div class="text-4xl mb-3">🪑</div>
        <div class="text-xl font-bold text-gray-800 mb-1">Table {{ table.tableNumber }}</div>
        <div class="text-gray-600 mb-2">
          <i class="bi bi-people mr-1"></i>Capacity: {{ table.capacity }} guests
        </div>
        <div
          class="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full"
        >
          Available
        </div>

       <div v-if="selectedTableId === table.tableId" class="mt-3">
      <i class="bi bi-check-circle-fill text-green-800 text-xl"></i>
    </div>
      </div>
    </div>

    <div v-if="availableTables && availableTables.length > 0" class="flex justify-between pt-4">
      <button type="button" class="btn-back" @click="$emit('back')"><i class="bi bi-arrow-left mr-2"></i>Back</button>
      <button type="button" 
      :class="['px-6 py-3 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 transform', selectedTableId ?
        'bg-green-800 text-white hover:bg-green-700 hover:-translate-y-0.5 focus:ring-green-500 cursor-pointer'
        : 'bg-gray-900 text-gray-100 cursor-not-allowed'
       ]" :disabled="!selectedTableId" @click="handleNext">
        Confirm Selection
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AvailableTableResponse } from "@/types/bookings";
import {  ref, watch } from "vue";

const props = defineProps<{
  availableTables: AvailableTableResponse[];
  loading: boolean;
  error: string | null;
  selectedTable?: AvailableTableResponse;
}>();
const emit = defineEmits<{
  "update:selectedTable": [table: AvailableTableResponse];
  back: [];
  next: [];
  retry: [];
}>();

const selectedTableId = ref<number | null>(null);



const selectTable = (table: AvailableTableResponse) => {

    selectedTableId.value = selectedTableId.value === table.tableId ? null : table.tableId

  emit("update:selectedTable", table);
};
const handleNext = () => {
  if (selectedTableId.value) {
    emit("next");
  }
};

watch(
  () => props.selectedTable,
  (newTable) => {
    selectedTableId.value = newTable?.tableId || null;
  }
);
</script>
