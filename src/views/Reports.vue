<script setup>
import { computed, onMounted } from 'vue'
import { useInvoiceStore } from '../stores/invoices'
import { useBikeStore } from '../stores/bikes'
import { money } from '../utils/format'
const sales = useInvoiceStore(), bikes = useBikeStore()
onMounted(async()=>{await Promise.all([sales.fetchInvoices(),bikes.fetchBikes()])})
const total = computed(()=>sales.invoices.reduce((n,i)=>n+Number(i.totalAmount||0),0))
const paid = computed(()=>sales.invoices.reduce((n,i)=>n+Number(i.paidAmount||0),0))
const due = computed(()=>sales.invoices.reduce((n,i)=>n+Number(i.dueAmount||0),0))
const monthly = computed(()=>{
 const map = {}
 for (const i of sales.invoices) { const d = new Date(i.saleDate); const key = d.toLocaleString('en',{month:'long',year:'numeric'}); map[key]=(map[key]||0)+Number(i.totalAmount||0) }
 return Object.entries(map).sort((a,b)=>new Date(b[0])-new Date(a[0]))
})
</script>
<template><div class="grid gap-4 md:grid-cols-3"><div class="card"><p class="text-sm text-slate-500">Total sales</p><p class="mt-2 text-2xl font-bold">{{ money(total) }}</p></div><div class="card"><p class="text-sm text-slate-500">Total collected</p><p class="mt-2 text-2xl font-bold text-green-700">{{ money(paid) }}</p></div><div class="card"><p class="text-sm text-slate-500">Outstanding due</p><p class="mt-2 text-2xl font-bold text-red-700">{{ money(due) }}</p></div></div><section class="card mt-6"><h2 class="mb-4 font-bold">Monthly sales summary</h2><div v-for="[month,amount] in monthly" :key="month" class="flex justify-between border-b py-3 text-sm"><span>{{ month }}</span><b>{{ money(amount) }}</b></div><p v-if="!monthly.length" class="text-sm text-slate-400">No sales data yet.</p></section></template>
