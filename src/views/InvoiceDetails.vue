<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import InvoiceDocument from '../components/InvoiceDocument.vue'
import { downloadInvoicePdf } from '../utils/pdf'


const route = useRoute()
const invoice = ref(null)
const error = ref('')
const busy = ref(false)

const dealer = {
  name: 'Revoo Electric Bike Dealer',
  phone: '',
  address: '',
}

onMounted(async () => {
  try {
    const snap = await getDoc(doc(db, 'invoices', route.params.id))
    if (!snap.exists()) {
      throw new Error('Invoice not found.')
    }
    invoice.value = { id: snap.id, ...snap.data() }
  } catch (e) {
    error.value = e.message
  }
})

function printInvoice() {
  window.print()
}

async function download() {
  busy.value = true
  try {
    await downloadInvoicePdf(
      document.getElementById('invoice-paper'),
      `${invoice.value.invoiceNumber}.pdf`
    )
  } catch (e) {
    alert(e.message || 'PDF generation failed')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div v-if="error" class="card text-red-700">
    {{ error }}
  </div>

  <div v-else-if="invoice">
    <div class="no-print mb-5 flex flex-wrap justify-end gap-2">
      <RouterLink to="/sales" class="btn-secondary">
        Back to invoices
      </RouterLink>
      <button class="btn-secondary" @click="printInvoice">
        Print invoice
      </button>
      <button
        class="btn-primary"
        :disabled="busy"
        @click="download"
      >
        {{ busy ? 'Preparing PDF...' : 'Download PDF' }}
      </button>
    </div>

    <InvoiceDocument
      :invoice="invoice"
      :dealer-name="dealer.name"
      :dealer-phone="dealer.phone"
      :dealer-address="dealer.address"
    />
  </div>

  <div v-else class="card">
    Loading invoice...
  </div>
</template>