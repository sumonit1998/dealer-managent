<script setup>
import { onMounted } from 'vue'
import { useCustomerStore } from '../stores/customers'
const store = useCustomerStore()
onMounted(store.fetchCustomers)
</script>
<template><section class="card"><h2 class="mb-1 text-lg font-bold">Customers</h2><p class="mb-5 text-sm text-slate-500">Customer records are created automatically when an invoice is generated.</p><div class="overflow-x-auto"><table class="w-full"><thead><tr class="table-head"><th class="p-3">Customer</th><th class="p-3">Phone</th><th class="p-3">Address</th></tr></thead><tbody><tr v-for="c in store.customers" :key="c.id"><td class="table-cell font-semibold">{{ c.name }}</td><td class="table-cell">{{ c.phone }}</td><td class="table-cell">{{ c.address || '—' }}</td></tr><tr v-if="!store.customers.length"><td colspan="3" class="p-8 text-center text-slate-400">No customers yet.</td></tr></tbody></table></div></section></template>
