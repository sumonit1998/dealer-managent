import { defineStore } from 'pinia'
import { ref } from 'vue'
import { addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

const customersRef = collection(db, 'customers')
export const useCustomerStore = defineStore('customers', () => {
  const customers = ref([])
  async function fetchCustomers() {
    const snap = await getDocs(customersRef)
    customers.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }
  async function saveCustomer(data) {
    const name = String(data.name || '').trim()
    const phone = String(data.phone || '').trim()
    if (!name || !phone) throw new Error('Customer name and phone are required.')
    const existing = customers.value.find(c => c.phone === phone)
    if (existing) return existing.id
    const result = await addDoc(customersRef, {
      name, phone, address: String(data.address || '').trim(), createdAt: serverTimestamp()
    })
    await fetchCustomers()
    return result.id
  }
  return { customers, fetchCustomers, saveCustomer }
})
