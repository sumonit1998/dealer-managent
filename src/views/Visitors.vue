
<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

import { db } from '../firebase'

import {
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  deleteDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore'

// States
const showModal = ref(false)
const saving = ref(false)
const loading = ref(true)

const visitors = ref([])
const bikes = ref([])
const errorMessage = ref('')

let unsubscribeVisitors = null

// Form
const form = reactive({
  name: '',
  mobile: '',
  address: '',
  bikeId: ''
})

// Open modal
const openModal = () => {
  errorMessage.value = ''
  showModal.value = true
}

// Close modal
const closeModal = () => {
  showModal.value = false
  resetForm()
}

// Reset form
const resetForm = () => {
  form.name = ''
  form.mobile = ''
  form.address = ''
  form.bikeId = ''
}

// Load bikes from Firestore
const loadBikes = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'bikes'))

    bikes.value = snapshot.docs.map(item => {
      const data = item.data()

      return {
        id: item.id,
        model: data.model || data.bikeModel || data.name || 'Unknown Model',
        color: data.color || ''
      }
    })
  } catch (error) {
    console.error('Load bikes error:', error)
    errorMessage.value = 'Unable to load bikes.'
  }
}

// Realtime visitor list
const loadVisitors = () => {
  unsubscribeVisitors = onSnapshot(
    collection(db, 'visitors'),
    snapshot => {
      visitors.value = snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
      }))

      visitors.value.sort((a, b) => {
        const dateA = a.createdAt?.toMillis?.() || 0
        const dateB = b.createdAt?.toMillis?.() || 0
        return dateB - dateA
      })

      loading.value = false
    },
    error => {
      console.error('Visitor listener error:', error)
      loading.value = false
    }
  )
}

// Add visitor
const addVisitor = async () => {
  if (
    !form.name ||
    !form.mobile ||
    !form.address ||
    !form.bikeId
  ) {
    errorMessage.value = 'Please fill in all fields.'
    return
  }

  const selectedBike = bikes.value.find(
    bike => bike.id === form.bikeId
  )

  if (!selectedBike) {
    errorMessage.value = 'Please select a valid bike.'
    return
  }

  try {
    saving.value = true
    errorMessage.value = ''

    await addDoc(collection(db, 'visitors'), {
      name: form.name,
      mobile: form.mobile,
      address: form.address,
      bikeId: selectedBike.id,
      bikeModel: selectedBike.model,
      bikeColor: selectedBike.color,
      createdAt: serverTimestamp()
    })

    closeModal()

  } catch (error) {
    console.error('Add visitor error:', error)
    errorMessage.value = error.message || 'Failed to save visitor.'
  } finally {
    saving.value = false
  }
}

// Delete visitor
const deleteVisitor = async (id) => {
  if (!confirm('Are you sure you want to delete this visitor?')) {
    return
  }

  try {
    await deleteDoc(doc(db, 'visitors', id))
  } catch (error) {
    console.error('Delete visitor error:', error)
    alert('Unable to delete visitor.')
  }
}

// Lifecycle
onMounted(async () => {
  await loadBikes()
  loadVisitors()
})

onUnmounted(() => {
  if (unsubscribeVisitors) {
    unsubscribeVisitors()
  }
})
</script>

<template>
  <div class="card">
    

      <!-- Visitor Table -->
      <div class="overflow-hidden ">
            <div class="mx-auto max-w-7xl">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
            <h2 class="text-lg font-bold">Visitor Management</h2>
            <p class="text-sm text-slate-500">
            Manage your bike showroom visitors.
            </p>
        </div>
        <button class="btn-primary" @click="openModal">Add Visitor</button>
        </div>
        <div class="border-b p-5">
          <h2 class="text-lg font-semibold text-gray-800">
            Visitor List
          </h2>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="bg-gray-100 text-gray-600">
              <tr>
                <th class="px-5 py-4">#</th>
                <th class="px-5 py-4">Name</th>
                <th class="px-5 py-4">Mobile</th>
                <th class="px-5 py-4">Address</th>
                <th class="px-5 py-4">Bike Model</th>
                <th class="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody class="divide-y">
              <tr
                v-for="(visitor, index) in visitors"
                :key="visitor.id"
                class="hover:bg-gray-50"
              >
                <td class="px-5 py-4">{{ index + 1 }}</td>

                <td class="px-5 py-4 font-medium text-gray-800">
                  {{ visitor.name }}
                </td>

                <td class="px-5 py-4">
                  {{ visitor.mobile }}
                </td>

                <td class="px-5 py-4">
                  {{ visitor.address }}
                </td>

                <td class="px-5 py-4">
                  <span class="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                    {{ visitor.bikeModel }}
                  </span>
                </td>

                <td class="px-5 py-4">
                  <button
                    @click="deleteVisitor(visitor.id)"
                    class="rounded bg-red-50 px-3 py-2 text-red-600 hover:bg-red-100"
                  >
                    Delete
                  </button>
                </td>
              </tr>

              <tr v-if="!loading && visitors.length === 0">
                <td colspan="6" class="py-10 text-center text-gray-500">
                  No visitors found.
                </td>
              </tr>

              <tr v-if="loading">
                <td colspan="6" class="py-10 text-center text-gray-500">
                  Loading visitors...
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>

    <!-- Add Visitor Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="closeModal"
    >
      <div class="w-full max-w-lg rounded-2xl bg-white shadow-2xl">

        <!-- Modal Header -->
        <div class="flex items-center justify-between border-b p-5">
          <h2 class="text-xl font-bold text-gray-800">
            Add New Visitor
          </h2>

          <button
            @click="closeModal"
            class="text-2xl text-gray-400 hover:text-gray-700"
          >
            &times;
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="addVisitor" class="space-y-4 p-6">

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">
              Visitor Name *
            </label>
            <input
              v-model.trim="form.name"
              type="text"
              required
              placeholder="Enter visitor name"
              class="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">
              Mobile Number *
            </label>
            <input
              v-model.trim="form.mobile"
              type="tel"
              required
              placeholder="Enter mobile number"
              class="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">
              Address *
            </label>
            <textarea
              v-model.trim="form.address"
              required
              rows="3"
              placeholder="Enter visitor address"
              class="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            ></textarea>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">
              Select Bike Model *
            </label>

            <select
              v-model="form.bikeId"
              required
              class="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="" disabled>Select bike model</option>

              <option
                v-for="bike in bikes"
                :key="bike.id"
                :value="bike.id"
              >
                {{ bike.model }}
                {{ bike.color ? `- ${bike.color}` : '' }}
              </option>
            </select>

            <p v-if="bikes.length === 0" class="mt-2 text-xs text-red-500">
              No bikes available in bikes collection.
            </p>
          </div>

          <p v-if="errorMessage" class="text-sm text-red-600">
            {{ errorMessage }}
          </p>

          <!-- Buttons -->
          <div class="flex justify-end gap-3 border-t pt-5">
            <button
              type="button"
              @click="closeModal"
              class="rounded-lg border px-5 py-3 text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              :disabled="saving || bikes.length === 0"
              class="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {{ saving ? 'Saving...' : 'Save Visitor' }}
            </button>
          </div>

        </form>
      </div>
    </div>
  </div>
</template>

