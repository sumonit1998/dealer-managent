<script setup>
import { computed, onMounted, ref } from 'vue'
import { useInvoiceStore } from '../stores/invoices'
import { money, dateText } from '../utils/format'

const store = useInvoiceStore()
const search = ref('')

const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return store.invoices

  return store.invoices.filter((i) =>
    [
      i.invoiceNumber,
      i.customerName,
      i.customerPhone,
      i.bikeName,
      i.engineNo,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(q)
  )
})

onMounted(store.fetchInvoices)
</script>

<template>
  <section class="card">
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-bold">Sales invoices</h2>
        <p class="text-sm text-slate-500">
          Search and re-open previously generated invoices.
        </p>
      </div>
      <RouterLink to="/sales/new" class="btn-primary">
        Create invoice
      </RouterLink>
    </div>

    <input
      v-model="search"
      class="field mb-4 max-w-sm"
      placeholder="Search invoice, customer, phone, engine..."
    />

    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="table-head">
            <th class="p-3">Invoice no.</th>
            <th class="p-3">Customer</th>
            <th class="p-3">Bike</th>
            <th class="p-3">Date</th>
            <th class="p-3 text-right">Total</th>
            <th class="p-3">Due</th>
            <th class="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="i in rows" :key="i.id">
            <td class="table-cell font-semibold">
              {{ i.invoiceNumber }}
            </td>
            <td class="table-cell">
              {{ i.customerName }}
              <span class="block text-xs text-slate-400">
                {{ i.customerPhone }}
              </span>
            </td>
            <td class="table-cell">
              {{ i.bikeName }} {{ i.model }}
            </td>
            <td class="table-cell">
              {{ dateText(i.saleDate) }}
            </td>
            <td class="table-cell text-right">
              {{ money(i.totalAmount) }}
            </td>
            <td class="table-cell">
              {{ money(i.dueAmount) }}
            </td>
            <td class="table-cell">
              <RouterLink
                :to="`/invoices/${i.id}`"
                class="font-semibold text-blue-600"
              >
                View / Print
              </RouterLink>
            </td>
          </tr>

          <tr v-if="!rows.length">
            <td colspan="7" class="p-8 text-center text-slate-400">
              No invoices found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>