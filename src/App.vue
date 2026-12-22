<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'
import Login from './views/Login.vue'
import { LayoutDashboard, Bike, Users, ReceiptText, ChartNoAxesCombined, LogOut, UserCheck, Store, Plus } from 'lucide-vue-next'
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const loggedIn = computed(() => !!auth.user && auth.isAdmin())
onMounted(() => auth.init())
async function logout() { await auth.logout(); router.push('/login') }
</script>

<template>
  <div v-if="auth.user">
  <div v-if="loggedIn" class="min-h-screen bg-slate-50 md:flex">
    <aside class="w-full bg-slate-950 p-5 text-white md:fixed md:inset-y-0 md:w-64">
      <div class="mb-8 flex items-center gap-3">
        <div class="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 font-black">R</div>
        <div><div class="font-bold">REVOO</div><div class="text-xs text-slate-400">Dealer Management</div></div>
      </div>
      <nav class="grid grid-cols-2 gap-2 md:grid-cols-1">
        <RouterLink v-for="item in [
          {to:'/',label:'Dashboard',icon:LayoutDashboard},
          {to:'/bikes',label:'Bike Inventory',icon:Bike},
          {to:'/customers',label:'Customers',icon:Users},
          {to:'/sales',label:'Sales Invoices',icon:ReceiptText},
          {to:'/reports',label:'Reports',icon:ChartNoAxesCombined},
          {to:'/store',label:'Bike Store',icon:Store},
          {to:'/visitors',label:'Visitors',icon:UserCheck}
        ]" :key="item.to" :to="item.to" class="nav-link" :class="route.path===item.to?'nav-active':''">
          <component :is="item.icon" :size="18"/> {{ item.label }}
        </RouterLink>
      </nav>
      <button @click="logout" class="mt-8 flex items-center gap-2 text-sm text-slate-300 hover:text-white"><LogOut :size="17"/> Sign out</button>
    </aside>
    <main class="min-w-0 flex-1 p-4 md:ml-64 md:p-8">
      <header class="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div><p class="text-xs font-semibold uppercase tracking-wider text-blue-600">Revoo Electric Bike Dealer</p><h1 class="text-2xl font-bold text-slate-900">Dealer Management</h1></div>
        <RouterLink to="/sales/new" class="btn-primary"><Plus :size="17"/> New Sale</RouterLink>
      </header>
      <RouterView/>
    </main>
  </div>
  <RouterView v-else/>
  </div>
  <div v-else>
    <Login />
  </div>
</template>
