import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase'

const invoicesRef = collection(db, 'invoices')
const pad = (n) => String(n).padStart(5, '0')

export const useInvoiceStore = defineStore('invoices', () => {
  const invoices = ref([])
  const loading = ref(false)

  async function fetchInvoices() {
    loading.value = true
    try {
      const snap = await getDocs(query(invoicesRef, orderBy('createdAt', 'desc')))
      invoices.value = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    } finally {
      loading.value = false
    }
  }

  async function createSale({
    bike,
    customer,
    sellingPrice,
    discount = 0,
    paidAmount,
    paymentMethod,
    createdBy,
  }) {
    const price = Number(sellingPrice)
    const disc = Number(discount || 0)
    const paid = Number(paidAmount || 0)
    const total = price - disc

    if (!bike?.id || !customer?.name || !customer?.phone) {
      throw new Error('Select a bike and enter customer details.')
    }

    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      disc < 0 ||
      disc > price ||
      paid < 0 ||
      paid > total
    ) {
      throw new Error('Check selling price, discount and paid amount.')
    }

    const bikeRef = doc(db, 'bikes', bike.id)
    const invoiceRef = doc(invoicesRef)
    const customerRef = doc(db, 'customers', customer.id)
    const counterRef = doc(db, 'settings', 'invoiceCounter')

    const invoice = await runTransaction(db, async (tx) => {
      const [bikeSnap, counterSnap] = await Promise.all([
        tx.get(bikeRef),
        tx.get(counterRef),
      ])

      if (!bikeSnap.exists()) {
        throw new Error('Bike no longer exists.')
      }

      const currentBike = bikeSnap.data()
      if (currentBike.status !== 'available') {
        throw new Error('This bike has already been sold or is unavailable.')
      }

      if (
        currentBike.engineNo !== bike.engineNo ||
        currentBike.chassisNo !== bike.chassisNo
      ) {
        throw new Error('Bike details changed. Refresh inventory and try again.')
      }

      const next = Number(counterSnap.exists() ? counterSnap.data().lastNumber : 0) + 1
      const invoiceNumber = `REV-${new Date().getFullYear()}-${pad(next)}`
      const due = total - paid

      const data = {
        invoiceNumber,
        customerId: customer.id,
        customerName: customer.name,
        customerFather: customer.father,
        customerNid: customer.nid,
        customerPhone: customer.phone,
        customerAddress: customer.address || '',
        bikeId: bike.id,
        bikeName: currentBike.bikeName,
        model: currentBike.model,
        color: currentBike.color,
        motor: currentBike.motor || '',
        battery: currentBike.battery || '',
        engineNo: currentBike.engineNo,
        chassisNo: currentBike.chassisNo,
        wheelBase: currentBike.wheelBase,
        TyreSize: currentBike.TyreSize,
        manufactureYear: currentBike.manufactureYear,
        warrantyBook: currentBike.warrantyBook,
        weight: currentBike.weight,
        seat: currentBike.seat,
        notes: currentBike.notes,
        listedPrice: Number(currentBike.price),
        sellingPrice: price,
        discount: disc,
        totalAmount: total,
        paidAmount: paid,
        dueAmount: due,
        paymentMethod: paymentMethod || 'Cash',
        createdBy,
        saleDate: new Date().toISOString(),
        createdAt: serverTimestamp(),
      }

      tx.update(bikeRef, {
        status: 'sold',
        soldAt: serverTimestamp(),
        invoiceId: invoiceRef.id,
      })
      tx.set(invoiceRef, data)
      tx.set(
        customerRef,
        {
          name: customer.name,
          phone: customer.phone,
          address: customer.address || '',
          updatedAt: serverTimestamp(),
        }
      )
      tx.set(counterRef, { lastNumber: next }, { merge: true })

      return { id: invoiceRef.id, ...data }
    })

    await fetchInvoices()
    return invoice
  }

  return {
    invoices,
    loading,
    fetchInvoices,
    createSale,
  }
})