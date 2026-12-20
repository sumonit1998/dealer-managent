<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useBikeStore } from '../stores/bikes'
import { money, errorMessage } from '../utils/format'

const store = useBikeStore()

const show = ref(false)
const editing = ref(null)
const search = ref('')
const error = ref('')

const blank = () => ({
  bikeName: '', 
  model: '', 
  color: '',
  motor: '',  
  battery: '', 
  seat: '',
  engineNo: '',
  chassisNo: '', 
  wheelBase:'',
  weight: '',
  TyreSize: '',
  manufactureYear: '',
  warrantyBook: '',
  price: '',
  notes: '',
})

const form = reactive(blank())

const filtered = computed(() =>
  store.bikes.filter((b) =>
    [b.bikeName, b.model, b.engineNo, b.chassisNo]
      .join(' ')
      .toLowerCase()
      .includes(search.value.toLowerCase())
  )
)

onMounted(store.fetchBikes)

function open(bike = null) {
  Object.assign(form, blank(), bike || {})
  editing.value = bike?.id || null
  error.value = ''
  show.value = true
}

async function save() {
  error.value = ''
  try {
    await store.saveBike(form, editing.value)
    show.value = false
  } catch (e) {
    error.value = errorMessage(e)
  }
}

async function remove(b) {
  if (confirm(`Delete ${b.bikeName} ${b.model}?`)) {
    try {
      await store.removeBike(b.id)
    } catch (e) {
      alert(errorMessage(e))
    }
  }
}
</script>

<template>
  <section class="card">
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-bold">Bike inventory</h2>
        <p class="text-sm text-slate-500">
          Register each physical bike separately.
        </p>
      </div>
      <button class="btn-primary" @click="open()">Add bike</button>
    </div>

    <input
      v-model="search"
      class="field mb-4 max-w-sm"
      placeholder="Search bike, model, engine or chassis..."
    />

    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="table-head">
            <th class="p-3">Bike / Model</th>
            <th class="p-3">Color</th>
            <th class="p-3">Motor No.</th>
            <th class="p-3">Chassis No.</th>
            <th class="p-3">Price</th>
            <th class="p-3">Status</th>
            <th class="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in filtered" :key="b.id">
            <td class="table-cell font-semibold">
              {{ b.bikeName }}
              <span class="block font-normal text-slate-500">
                {{ b.model }}
              </span>
            </td>
            <td class="table-cell">{{ b.color }}</td>
            <td class="table-cell">{{ b.engineNo }}</td> <!-- Motor No -->
            <td class="table-cell">{{ b.chassisNo }}</td>
            <td class="table-cell">{{ money(b.price) }}</td>
            <td class="table-cell">
              <span
                class="rounded-full px-2 py-1 text-xs font-semibold"
                :class="
                  b.status === 'sold'
                    ? 'bg-slate-100 text-slate-500'
                    : 'bg-green-50 text-green-700'
                "
              >
                {{ b.status }}
              </span>
            </td>
            <td class="table-cell">
              <button
                v-if="b.status !== 'sold'"
                class="mr-3 text-blue-600"
                @click="open(b)"
              >
                Edit
              </button>
              <button
                
                class="text-red-600"
                @click="remove(b)"
              >
                Delete
              </button>
            </td>
          </tr>
          <tr v-if="!filtered.length">
            <td colspan="7" class="p-8 text-center text-slate-400">
              No bikes found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <div
    v-if="show"
    class="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/50 p-4"
  >
    <form
      class="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl"
      @submit.prevent="save"
    >
      <div class="mb-5 flex justify-between">
        <h3 class="text-lg font-bold">
          {{ editing ? 'Edit bike' : 'Register new bike' }}
        </h3>
        <button type="button" @click="show = false">✕</button>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <label>
          <span class="field-label">Bike name *</span>
          <input v-model="form.bikeName" class="field" required placeholder="Revoo" />
        </label>
        <label>
          <span class="field-label">Model *</span>
          <input v-model="form.model" class="field" required placeholder="ex: C32Y " />
        </label>
        <label>
          <span class="field-label">Price (BDT) *</span>
          <input
            v-model="form.price"
            type="number"
            min="1"
            class="field"
            required
            placeholder="ex: 90000"
          />
        </label>
        <label>
          <span class="field-label">Color *</span>
          <input v-model="form.color" class="field" required placeholder="ex: Blue" />
        </label>
        <label>
          <span class="field-label">Motor Watt</span>
          <input v-model="form.motor" class="field" placeholder="ex: 1000W" />
        </label>
        <label>
          <span class="field-label">Battery</span>
          <input v-model="form.battery" class="field" placeholder="ex: 72V" />
        </label>
        <label>
          <span class="field-label">motor number *</span>
          <input v-model="form.engineNo" class="field" required placeholder="XW60V1000W******" />
        </label>
        <label>
          <span class="field-label">Chassis number *</span>
          <input v-model="form.chassisNo" class="field" required placeholder="HB3BH2112T*****" />
        </label>
        <label>
          <span class="field-label">Wheel Base</span>
          <input v-model="form.wheelBase" class="field" placeholder="ex: 10"/>
        </label>
        <label>
          <span class="field-label">Seating Capacity</span>
          <input v-model="form.seat" class="field" placeholder="ex: 2" />
        </label>
        <label>
          <span class="field-label">Tyre Size</span>
          <input v-model="form.TyreSize" class="field" placeholder="ex: 12" />
        </label>
        <label>
          <span class="field-label">Manufacture Year</span>
          <input v-model="form.manufactureYear" type="number" class="field"  placeholder="ex: 2026" />
        </label>
        <label>
          <span class="field-label">Weight</span>
          <input v-model="form.weight" class="field" placeholder="ex: 90KG"  />
        </label>
        <label>
          <span class="field-label">Warranty Book</span>
           <input v-model="form.warrantyBook" class="field" placeholder="ex: Yes or No"  />
        </label>
        
        <label class="sm:col-span-2">
          <span class="field-label">Notes</span>
          <textarea placeholder="Type your Note" v-model="form.notes" class="field" rows="2" />
        </label>
      </div>

      <p
        v-if="error"
        class="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
      >
        {{ error }}
      </p>

      <div class="mt-5 flex justify-end gap-2">
        <button type="button" class="btn-secondary" @click="show = false">
          Cancel
        </button>
        <button class="btn-primary">Save bike</button>
      </div>
    </form>
  </div>
</template>