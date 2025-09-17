<template>
  <div class="bg-wihte border border-gray-200 rounded-lg p-6 shadow-sm">
    <h3 class="text-2xl font-bold text-gray-800 mb-6">Your Information</h3>
    <form @submit.prevent="handleNext" class="space-y-6">
      <div class="space-y-2">
        <label for="name" class="block text-sm font-semibold text-gray-700">
          <i class="bi bi-person-circle mr-2"></i> Name *
        </label>
        <input
          id="name"
          type="text"
          v-model="localCustomer.name"
          required
          placeholder="Enter your full name"
          autocomplete="off"
          class="input-form"
        />
      </div>
      <div class="space-y-2">
        <label for="phone" class="block text-sm font-semibold text-gray-700"
          ><i class="bi bi-telephone mr-5"></i>Phone Number *
        </label>
        <input
          id="phone"
          type="tel"
          v-model="localCustomer.phone"
          required
          placeholder="Enter your phone number "
          autocomplete="off"
          class="input-form"
          @blur="validatePhone"
        />
        <p v-if="phoneError" class="text-red-600 text-sm mt-1">{{ phoneError }}</p>
      </div>
      <div class="space-y-2">
        <lable for="email" class="block text-sm font-semibold text-gray-700">
          <i class="bi bi-envelope mr-2"></i>Email *</lable
        >
        <input
          id="email"
          type="email"
          v-model="localCustomer.email"
          required
          placeholder="Enter your email address "
          autocomplete="off"
          class="input-form"
          @blur="validateEmail"
        />
        <p v-if="emailError" class="text-red-600 text-sm mt-1">{{ emailError }}</p>
      </div>
      <div class="flex justify-end pt-4">
        <button type="submit" class="btn-continue">
          <i class="bi bi-arrow-right mr-2"></i>Continue
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Customer } from "@/types/bookings";
import { ref, watch } from "vue";


const props = defineProps<{
  modelValue: Customer;
}>();

const emit = defineEmits<{
  "update:modelValue": [customer: Customer];
  next: [];
}>();

const localCustomer = ref<Customer>({ ...props.modelValue });

watch(
  localCustomer,
  (newValue) => {
    emit("update:modelValue", newValue);
  },
  { deep: true }
);
const handleNext = () => {
  validatePhone();
  validateEmail();
  if (phoneError.value) {
    return;
  }
  emit("next");
};

const phoneError = ref("");
const emailError = ref("");

function validatePhone() {
  const phonePattern = /^[0-9]{7,15}$/;
  if (!localCustomer.value.phone) {
    phoneError.value = "Phone number is required";
  } else if (!phonePattern.test(localCustomer.value.phone)) {
    phoneError.value = "Invalid phone number. Use digits only";
  } else {
    phoneError.value = "";
  }
};
function validateEmail() {
    const emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!localCustomer.value.email) {
      emailError.value = "Email is required";
    } else if (!emailPattern.test(localCustomer.value.email)) {
      emailError.value = "Invalid email address.";
    } else {
      emailError.value = "";
    }
  };
</script>
