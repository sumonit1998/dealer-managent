<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useBikeStore } from '../stores/bikes'
import { useCustomerStore } from '../stores/customers'
import { useInvoiceStore } from '../stores/invoices'
import { useAuthStore } from '../stores/auth'
import { money, errorMessage } from '../utils/format'

const router = useRouter()
const bikes = useBikeStore()
const customers = useCustomerStore()
const invoices = useInvoiceStore()
const auth = useAuthStore()

const bikeId = ref('')
const busy = ref(false)
const error = ref('')
const isCustomPaidAmount = ref(false)

const form = reactive({
  name: '',
  father: '',
  nid: '',
  phone: '',
  address: '',
  sellingPrice: '',
  discount: 0,
  paidAmount: '',
  paymentMethod: 'Cash',
})

const availableBikes = computed(() =>
  bikes.bikes.filter((b) => b.status === 'available')
)

const bike = computed(() =>
  bikes.bikes.find((b) => b.id === bikeId.value)
)

const sellingPriceNum = computed(() => Math.max(0, Number(form.sellingPrice) || 0))
const discountNum = computed(() => Math.max(0, Number(form.discount) || 0))

const total = computed(() =>
  Math.max(0, sellingPriceNum.value - discountNum.value)
)

const paidNum = computed(() =>
  Math.min(total.value, Math.max(0, Number(form.paidAmount) || 0))
)

const due = computed(() =>
  Math.max(0, total.value - paidNum.value)
)

// Keep paidAmount equal to (sellingPrice - discount) unless the user manually edits paidAmount
watch(total, (newTotal) => {
  if (!isCustomPaidAmount.value) {
    form.paidAmount = newTotal > 0 ? newTotal : ''
  } else if ((Number(form.paidAmount) || 0) > newTotal) {
    form.paidAmount = newTotal
  }
})

function onPaidAmountInput() {
  isCustomPaidAmount.value = form.paidAmount !== ''
}

onMounted(async () => {
  await Promise.all([bikes.fetchBikes(), customers.fetchCustomers()])
})

function selectBike() {
  isCustomPaidAmount.value = false
  if (bike.value) {
    const price = Number(bike.value.price) || 0
    form.sellingPrice = price
    form.discount = 0
    form.paidAmount = price
  } else {
    form.sellingPrice = ''
    form.discount = 0
    form.paidAmount = ''
  }
}

async function submit() {
  error.value = ''
  busy.value = true

  try {
    const payload = {
      name: form.name.trim(),
      father: (form.father ?? '').trim(),
      nid: (form.nid ?? '').trim(),
      phone: form.phone.trim(),
      address: (form.address ?? '').trim(),
      sellingPrice: sellingPriceNum.value,
      discount: discountNum.value,
      paidAmount: paidNum.value,
      paymentMethod: form.paymentMethod,
    }

    const customerId = await customers.saveCustomer(payload)
    const invoice = await invoices.createSale({
      bike: bike.value,
      customer: {
        id: customerId,
        name: payload.name,
        father: payload.father,
        nid: payload.nid,
        phone: payload.phone,
        address: payload.address,
      },
      sellingPrice: payload.sellingPrice,
      discount: payload.discount,
      paidAmount: payload.paidAmount,
      paymentMethod: payload.paymentMethod,
      createdBy: auth.user?.uid,
    })

    router.push(`/invoices/${invoice.id}`)
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="grid gap-6 xl:grid-cols-[1fr_340px]" @submit.prevent="submit">
    <div class="space-y-6">
      <section class="card">
        <h2 class="mb-4 text-lg font-bold">Customer information</h2>

        <div class="grid gap-4 sm:grid-cols-2">
          <label>
            <span class="field-label">Customer name *</span>
            <input v-model="form.name" class="field" placeholder="Customer Name" required />
          </label>

          <label>
            <span class="field-label">Father's Name *</span>
            <input v-model="form.father" class="field" placeholder="Customer Father's Name" required />
          </label>

          <label>
            <span class="field-label">National ID No *</span>
            <input v-model="form.nid" class="field" placeholder="Customer NID No" required />
          </label>

          <label>
            <span class="field-label">Mobile number *</span>
            <input v-model="form.phone" class="field" required />
          </label>

          <label class="sm:col-span-2">
            <span class="field-label">Customer Address</span>
            <textarea v-model="form.address" placeholder="Customer Address" class="field" rows="2" />
          </label>
        </div>
      </section>

      <section class="card">
        <h2 class="mb-4 text-lg font-bold">Select bike</h2>

        <label>
          <span class="field-label">Available bike *</span>
          <select
            v-model="bikeId"
            class="field"
            required
            @change="selectBike"
          >
            <option value="">Choose bike</option>
            <option
              v-for="b in availableBikes"
              :key="b.id"
              :value="b.id"
            >
              {{ b.bikeName }} {{ b.model }} · {{ b.color }} · {{ b.chassisNo }}
            </option>
          </select>
        </label>

        <div
          v-if="bike"
          class="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2"
        >
          <p>Model: <b>{{ bike.model }}</b></p>
          <p>Color: <b>{{ bike.color }}</b></p>
          <p>Motor: <b>{{ bike.motor || '—' }}</b></p>
          <p>Battery: <b>{{ bike.battery || '—' }}</b></p>
          <p>Motor No.: <b>{{ bike.engineNo }}</b></p>
          <p>Chassis No.: <b>{{ bike.chassisNo }}</b></p>
        </div>
      </section>

      <section class="card">
        <h2 class="mb-4 text-lg font-bold">Payment details</h2>

        <div class="grid gap-4 sm:grid-cols-2">
          <label>
            <span class="field-label">Selling price (BDT) *</span>
            <input
              v-model.number="form.sellingPrice"
              class="field"
              type="number"
              min="1"
              required
            />
          </label>

          <label>
            <span class="field-label">Discount (BDT)</span>
            <input
              v-model.number="form.discount"
              class="field"
              type="number"
              min="0"
              :max="sellingPriceNum"
            />
          </label>

          <label>
            <span class="field-label">Paid amount (BDT)</span>
            <input
              v-model.number="form.paidAmount"
              class="field"
              type="number"
              min="0"
              :max="total"
              @input="onPaidAmountInput"
            />
          </label>

          <label>
            <span class="field-label">Payment method</span>
            <select v-model="form.paymentMethod" class="field">
              <option>Cash</option>
              <option>Other</option>
            </select>
          </label>
        </div>
      </section>

      <p
        v-if="error"
        class="rounded-xl bg-red-50 p-4 text-sm text-red-700"
      >
        {{ error }}
      </p>
    </div>

    <aside class="card h-fit">
      <h2 class="mb-4 font-bold">Invoice summary</h2>

      <div class="space-y-3 text-sm">
        <div class="flex justify-between">
          <span class="text-slate-500">Selling price</span>
          <b>{{ money(sellingPriceNum) }}</b>
        </div>

        <div class="flex justify-between">
          <span class="text-slate-500">Discount</span>
          <b>{{ money(discountNum) }}</b>
        </div>

        <div class="flex justify-between border-t pt-3 text-base">
          <span class="font-bold">Total</span>
          <b>{{ money(total) }}</b>
        </div>

        <div class="flex justify-between">
          <span class="text-slate-500">Paid</span>
          <b>{{ money(paidNum) }}</b>
        </div>

        <div class="flex justify-between text-red-700">
          <span>Due</span>
          <b>{{ money(due) }}</b>
        </div>
      </div>

      <button
        class="btn-primary mt-6 w-full"
        :disabled="busy || !bike"
      >
        {{ busy ? 'Processing sale...' : 'Create sales invoice' }}
      </button>

      <p class="mt-3 text-xs leading-5 text-slate-400">
        The selected bike is marked sold in the same Firestore transaction that creates the invoice.
      </p>
    </aside>
  </form>
</template>