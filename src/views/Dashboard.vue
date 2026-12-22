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
  bikes.bikes.filter((b) => b.status === 'sold').length
)

const available = computed(() =>
  bikes.bikes.filter((b) => b.status === 'available').length
)

const revenue = computed(() =>
  sales.invoices.reduce((sum, inv) => sum + Number(inv.totalAmount || 0), 0)
)

const today = computed(() => new Date().toDateString())

const todaySales = computed(() =>
  sales.invoices.filter(
    (inv) => new Date(inv.saleDate).toDateString() === today.value
  ).length
)
</script>

<template>
  <div>
    <!-- Primary stats -->
    <div class="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total bikes"
        :value="bikes.bikes.length"
        hint="Registered inventory"
      />
      <StatCard
        label="Available bikes"
        :value="available"
        hint="Ready for sale"
      />
      <StatCard
        label="Sold bikes"
        :value="sold"
        hint="Completed sales"
      />
      <StatCard
        label="Total sales value"
        :value="money(revenue)"
        hint="Before any refunds"
      />
    </div>

    <!-- Secondary stats -->
    <div class="mb-6 grid gap-4 md:grid-cols-2">
      <StatCard
        label="Today's invoices"
        :value="todaySales"
        hint="Invoices created today"
      />
      <StatCard
        label="Customers"
        :value="customers.customers.length"
        hint="Saved customer records"
      />
    </div>

    <!-- Recent sales table -->
    <section class="card">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-bold">Recent sales</h2>
        <RouterLink to="/sales" class="text-sm font-semibold text-blue-600">
          View all
        </RouterLink>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="table-head">
              <th class="p-3">Invoice</th>
              <th class="p-3">Customer</th>
              <th class="p-3">Bike</th>
              <th class="p-3">Date</th>
              <th class="p-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="i in sales.invoices.slice(0, 6)" :key="i.id">
              <td class="table-cell">
                <RouterLink
                  :to="`/invoices/${i.id}`"
                  class="font-semibold text-blue-600"
                >
                  {{ i.invoiceNumber }}
                </RouterLink>
              </td>
              <td class="table-cell">{{ i.customerName }}</td>
              <td class="table-cell">{{ i.bikeName }} {{ i.model }}</td>
              <td class="table-cell">{{ dateText(i.saleDate) }}</td>
              <td class="table-cell text-right font-semibold">
                {{ money(i.totalAmount) }}
              </td>
            </tr>

            <tr v-if="!sales.invoices.length">
              <td colspan="5" class="p-8 text-center text-sm text-slate-400">
                No sales yet.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>