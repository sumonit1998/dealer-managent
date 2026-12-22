import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Bikes from '../views/Bikes.vue'
import Customers from '../views/Customers.vue'
import Sales from '../views/Sales.vue'
import CreateInvoice from '../views/CreateInvoice.vue'
import InvoiceDetails from '../views/InvoiceDetails.vue'
import Reports from '../views/Reports.vue'
import Visitors from '../views/Visitors.vue'
import BikeList from '../views/BikeList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', component: Login,},
    { path: '/', component: Dashboard, meta: { auth: true } },
    { path: '/bikes', component: Bikes, meta: { auth: true } },
    { path: '/customers', component: Customers, meta: { auth: true } },
    { path: '/sales', component: Sales, meta: { auth: true } },
    { path: '/sales/new', component: CreateInvoice, meta: { auth: true } },
    { path: '/invoices/:id', component: InvoiceDetails, meta: { auth: true } },
    { path: '/reports', component: Reports, meta: { auth: true } },
    { path: '/visitors', component: Visitors, meta: { auth: true } },
    { path: '/store', component: BikeList, meta: { auth: true } }
    
  ]
})
router.beforeEach(async (to) => {
  const auth = useAuthStore()
  await auth.init()

 if (to.meta.requiresAuth && !auth.user) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }

  if (to.path === '/login' && auth.user && auth.isAdmin()) {
    return '/'
  }
})
export default router
