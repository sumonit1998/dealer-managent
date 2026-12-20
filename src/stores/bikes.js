import { defineStore } from 'pinia'
import { ref } from 'vue'
import { addDoc, collection, deleteDoc, doc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '../firebase'

const bikesRef = collection(db, 'bikes')
const clean = value => String(value || '').trim()

export const useBikeStore = defineStore('bikes', () => {
  const bikes = ref([])
  const loading = ref(false)

  async function fetchBikes() {
    loading.value = true
    try {
      const snap = await getDocs(bikesRef)
      bikes.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
    } finally { loading.value = false }
  }

  async function validateUnique(data, exceptId = null) {
    for (const field of ['engineNo', 'chassisNo']) {
      const value = clean(data[field]).toUpperCase()
      if (!value) throw new Error(`${field === 'engineNo' ? 'Engine / motor number' : 'Chassis number'} is required.`)
      const snap = await getDocs(query(bikesRef, where(field, '==', value)))
      if (snap.docs.some(d => d.id !== exceptId)) {
        throw new Error(`${field === 'engineNo' ? 'Engine / motor' : 'Chassis'} number already exists.`)
      }
    }
  }

  async function saveBike(data, id = null) {
    const payload = {
      bikeName: clean(data.bikeName), 
      model: clean(data.model), 
      color: clean(data.color),
      motor: clean(data.motor),  
      battery: clean(data.battery), 
      seat: clean(data.seat),
      engineNo: clean(data.engineNo).toUpperCase(),
      chassisNo: clean(data.chassisNo).toUpperCase(), 
      wheelBase: clean(data.wheelBase),
      TyreSize: clean(data.TyreSize),
      manufactureYear: clean(data.manufactureYear),
      warrantyBook: clean(data.warrantyBook),
      weight: clean(data.weight),
      price: Number(data.price),
      notes: clean(data.notes), status: data.status || 'available', updatedAt: serverTimestamp()
    }
    if (!payload.bikeName || !payload.model || !payload.color || !Number.isFinite(payload.price) || payload.price <= 0) {
      throw new Error('Enter bike name, model, color and a valid price.')
    }
    if (id) {
      const existing = bikes.value.find(b => b.id === id)
      if (existing?.status === 'sold') throw new Error('Sold bikes cannot be edited.')
    }
    await validateUnique(payload, id)
    if (id) await updateDoc(doc(db, 'bikes', id), payload)
    else await addDoc(bikesRef, { ...payload, status: 'available', createdAt: serverTimestamp() })
    await fetchBikes()
  }

  async function removeBike(id) {
    const bike = bikes.value.find(b => b.id === id)
    if (bike?.status === 'sold') throw new Error('Sold bikes cannot be deleted.')
    await deleteDoc(doc(db, 'bikes', id))
    await fetchBikes()
  }

  return { bikes, loading, fetchBikes, saveBike, removeBike }
})
