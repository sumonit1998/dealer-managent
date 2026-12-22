<script setup>
import { computed, onMounted } from 'vue'
import { useBikeStore } from '../stores/bikes'
import { useInvoiceStore } from '../stores/invoices'
import { useCustomerStore } from '../stores/customers'
import StatCard from '../components/StatCard.vue'
import { money, dateText } from '../utils/format'

const bikes = useBikeStore()
const sales = useInvoiceStore()
const customers = useCustomerStore()

onMounted(async () => {
  await Promise.all([
    bikes.fetchBikes(),
    sales.fetchInvoices(),
    customers.fetchCustomers(),
  ])
})

const sold = computed(() =>
  bikes.bikes.filter(b => b.status === 'sold').length
)

const available = computed(() =>
  bikes.bikes.filter(b => b.status === 'available').length
)

// Group bike quantity by bike name and model
const modelQuantities = computed(() => {
  const grouped = {}

  bikes.bikes.forEach(bike => {
    const key = `${bike.bikeName || ''}_${bike.model || ''}`

    if (!grouped[key]) {
      grouped[key] = {
        bikeName: bike.bikeName || 'Unknown',
        model: bike.model || 'Unknown',
        total: 0,
        available: 0,
        sold: 0,
      }
    }

    grouped[key].total++

    if (bike.status === 'available') {
      grouped[key].available++
    }

    if (bike.status === 'sold') {
      grouped[key].sold++
    }
  })

  return Object.values(grouped)
})

const revenue = computed(() =>
  sales.invoices.reduce(
    (sum, inv) => sum + Number(inv.totalAmount || 0),
    0
  )
)

const today = computed(() => new Date().toDateString())

const todaySales = computed(() =>
  sales.invoices.filter(
    inv => new Date(inv.saleDate).toDateString() === today.value
  ).length
)
</script>
<!-- Model wise bike quantity -->
 <template>
<section class="card mb-6">
  <div class="mb-4 flex items-center justify-between">
    <h2 class="font-bold text-lg">
      Bike Stock Model Wise
    </h2>

    <span class="rounded-lg bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600">
      {{ modelQuantities.length }} Models
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="table-head">
          <th class="p-3 text-left">Bike Name</th>
          <th class="p-3 text-left">Model</th>
          <th class="p-3 text-center">Total Qty</th>
          <th class="p-3 text-center">Available</th>
          <th class="p-3 text-center">Sold</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="bike in modelQuantities"
          :key="bike.bikeName + bike.model"
          class="border-b border-slate-100 hover:bg-slate-50"
        >
          <td class="table-cell font-semibold">
            {{ bike.bikeName }}
          </td>

          <td class="table-cell">
            {{ bike.model }}
          </td>

          <td class="table-cell text-center font-bold">
            {{ bike.total }}
          </td>

          <td class="table-cell text-center">
            <span class="rounded-full bg-green-100 px-3 py-1 font-semibold text-green-700">
              {{ bike.available }}
            </span>
          </td>

          <td class="table-cell text-center">
            <span class="rounded-full bg-red-100 px-3 py-1 font-semibold text-red-700">
              {{ bike.sold }}
            </span>
          </td>
        </tr>

        <tr v-if="!modelQuantities.length">
          <td colspan="5" class="p-8 text-center text-slate-400">
            No bike inventory found.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
</template>