<script setup>
defineProps({ label: String, value: [String, Number], hint: String })
</script>
<template><div class="card"><p class="text-sm font-medium text-slate-500">{{ label }}</p><p class="mt-2 text-2xl font-bold text-slate-900">{{ value }}</p><p class="mt-1 text-xs text-slate-400">{{ hint }}</p></div></template>