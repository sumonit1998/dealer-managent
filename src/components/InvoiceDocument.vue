<script setup>
import { money, dateText } from '../utils/format'

defineProps({
  invoice: {
    type: Object,
    required: true,
  },
  dealerName: {
    type: String,
    default: 'Revoo Electric Bike Dealer',
  },
  dealerPhone: {
    type: String,
    default: '',
  },
  dealerAddress: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <article
    id="invoice-paper"
    class="mx-auto max-w-4xl bg-white p-8 text-slate-900 shadow-sm print:shadow-none"
  >
   <div class="flex items-start justify-between gap-6 border-b-2 border-slate-900 pb-6">
      <div class="flex items-center gap-3">
        <div class="grid h-14 w-14 place-items-center rounded-xl bg-slate-950 text-2xl font-black text-white">
          R
        </div>

        <div>
          <h1 class="text-2xl font-black tracking-tight">
            {{ dealerName }}
          </h1>
          <p class="text-sm text-slate-500">
            Electric Bike Sales Invoice
          </p>
          <p v-if="dealerAddress" class="mt-1 text-xs text-slate-500">
            {{ dealerAddress }}
          </p>
          <p v-if="dealerPhone" class="text-xs text-slate-500">
            Phone: {{ dealerPhone }}
          </p>
        </div>
      </div>

      <div class="text-right">
        <p class="text-xs font-bold uppercase tracking-widest text-blue-700">
          Sales Invoice
        </p>
        <p class="mt-2 text-lg font-bold">
          {{ invoice.invoiceNumber }}
        </p>
        <p class="text-sm text-slate-500">
          Date: {{ dateText(invoice.saleDate) }}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-8 py-7">
      <div>
        <p class="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          Bill To
        </p>
        <p class="font-bold">{{ invoice.customerName }}</p>
        <p class="text-sm">{{ invoice.customerPhone }}</p>
        <p class="text-sm text-slate-500">{{ invoice.customerAddress }}</p>
      </div>

      <div>
        <p class="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          Payment
        </p>
        <p class="text-sm">
          Method: <b>{{ invoice.paymentMethod }}</b>
        </p>
        <p class="text-sm">
          Status: <b>{{ Number(invoice.dueAmount) <= 0 ? 'Paid' : 'Partially Paid' }}</b>
        </p>
      </div>
    </div>

    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-slate-900 text-left text-xs uppercase text-white">
          <th class="p-3">Bike description</th>
          <th class="p-3">Identification</th>
          <th class="p-3 text-right">Price</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td class="border-b p-3 align-top">
            <b>{{ invoice.bikeName }} - {{ invoice.model }}</b>
            <p class="text-sm text-slate-500">
              Color: {{ invoice.color }} · Motor: {{ invoice.motor || '—' }} · Battery: {{ invoice.battery || '—' }}
            </p>
          </td>
          <td class="border-b p-3 text-sm">
            Motor No: {{ invoice.engineNo }}
            <br />
            Chassis: {{ invoice.chassisNo }}
          </td>
          <td class="border-b p-3 text-right font-semibold">
            {{ money(invoice.sellingPrice) }}
          </td>
        </tr>
      </tbody>
    </table>

    <div class="ml-auto mt-6 w-full max-w-sm space-y-2 text-sm">
      <div class="flex justify-between">
        <span>Subtotal</span>
        <b>{{ money(invoice.sellingPrice) }}</b>
      </div>

      <div class="flex justify-between">
        <span>Discount</span>
        <b>{{ money(invoice.discount) }}</b>
      </div>

      <div class="flex justify-between border-t pt-3 text-base">
        <span class="font-bold">Total</span>
        <b>{{ money(invoice.totalAmount) }}</b>
      </div>

      <div class="flex justify-between">
        <span>Paid</span>
        <b>{{ money(invoice.paidAmount) }}</b>
      </div>

      <div class="flex justify-between text-base text-red-700">
        <span class="font-bold">Due</span>
        <b>{{ money(invoice.dueAmount) }}</b>
      </div>
    </div>

    <div class="mt-16 grid grid-cols-2 gap-16 text-center text-xs text-slate-500">
      <div class="border-t border-slate-400 pt-2">
        Customer Signature
      </div>
      <div class="border-t border-slate-400 pt-2">
        Authorized Dealer Signature
      </div>
    </div>

    <p class="mt-10 text-center text-xs text-slate-400">
      Thank you for choosing Revoo Electric Bike Dealer.
    </p>
      
    
    <!-- <div class="h-2 w-full bg-gradient-to-r from-slate-900 via-red-600 to-amber-500"></div>

    <div class="p-6 sm:p-8 space-y-5">
      
      <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-slate-900 pb-4">
        
        <div class="flex items-center gap-4">
          <div class="bg-slate-950 text-white px-4 py-2.5 rounded-xl border border-slate-800 shrink-0">
            <div class="text-2xl font-black tracking-tight leading-none">
              REV<span class="text-red-500">OO</span>
            </div>
            <div class="text-[9px] font-semibold tracking-[0.16em] text-slate-300 uppercase mt-1">
              Electric Motorcycle Brand
            </div>
          </div>
          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Rasel Enterprise
            </h2>
            <p class="text-xs text-slate-600 mt-0.5">
              Address: <span class="font-medium text-slate-800">Notun Bus Stand, Jamalpur-2000.</span>
            </p>
            <p class="text-xs text-slate-600">
              Call: <span class="font-medium text-slate-800">01720-020002, 01745-392553</span>
              <span class="mx-1.5 text-slate-300">|</span>
              Email: <span class="font-medium text-slate-800">raselahmed270382@gmail.com</span>
            </p>
          </div>
        </div>

        
        <div class="sm:text-right shrink-0">
          <span class="inline-block rounded-md bg-gray-600 px-3.5 py-1.5 text-xs font-bold tracking-[0.18em] text-white uppercase">
            Delivery Challan
          </span>
        </div>
      </header>

      
      <section class="grid grid-cols-1 md:grid-cols-12 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs">
        
        <div class="md:col-span-8 space-y-2">
          <div class="grid grid-cols-12 items-center gap-2">
            <label class="col-span-4 sm:col-span-3 font-semibold text-slate-600">Customer Name: </label>
            <p class="inline-block font-bold"> {{invoice.customerName}}</p>
          </div>
          <div class="grid grid-cols-12 items-center gap-2">
            <label class="col-span-4 sm:col-span-3 font-semibold text-slate-600">Father's / Husband's:</label>
            <p class="inline-block">{{invoice.customerFather}}</p>
          </div>
          <div class="grid grid-cols-12 items-center gap-2">
            <label class="col-span-4 sm:col-span-3 font-semibold text-slate-600">Address:</label>
            <input type="text" placeholder="Village / Post / Upazila / District" class="col-span-8 sm:col-span-9 bg-white border border-slate-200 rounded-md px-2.5 py-1 text-slate-900 focus:outline-none focus:border-slate-900" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div class="grid grid-cols-12 items-center gap-2">
              <label class="col-span-4 font-semibold text-slate-600">Mobile:</label>
              <input type="text" placeholder="01XXXXXXXXX" class="col-span-8 bg-white border border-slate-200 rounded-md px-2.5 py-1 text-slate-900 focus:outline-none focus:border-slate-900" />
            </div>
            <div class="grid grid-cols-12 items-center gap-2">
              <label class="col-span-4 sm:col-span-3 font-semibold text-slate-600">NID:</label>
              <input type="text" placeholder="National ID No." class="col-span-8 sm:col-span-9 bg-white border border-slate-200 rounded-md px-2.5 py-1 text-slate-900 focus:outline-none focus:border-slate-900" />
            </div>
          </div>
        </div>

        
        <div class="md:col-span-4 flex flex-col justify-between gap-2 md:border-l md:border-slate-200 md:pl-4">
          <div class="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-1.5">
            <span class="font-semibold text-slate-600">Customer ID</span>
            <p>{{ invoice.invoiceNumber }}</p>
            
          </div>
          <div class="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-1.5">
            <span class="font-semibold text-slate-600">Dealer ID</span>
            <p>Jamalpur-1</p>
          </div>
          <div class="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-1.5">
            <span class="font-semibold text-slate-600">Sale Date</span>
            <p>{{ dateText(invoice.saleDate) }}</p>
          </div>
        </div>
      </section>

      
      <section class="overflow-hidden rounded-xl border border-slate-300">
        <table class="w-full border-collapse text-xs">
          <thead>
            <tr class="bg-gray-600 text-white text-left">
              <th class="w-10 py-2 px-2.5 font-semibold text-center border-r border-slate-700">#</th>
              <th class="w-[42%] py-2 px-3 font-semibold border-r border-slate-700">Particulars</th>
              <th class="py-2 px-3 font-semibold">Details / Specification</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">1</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Model of Vehicle</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">2</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Color</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">3</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Chassis No</td>
              <td class="py-1 px-3"><input type="text" class="w-full font-mono bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">4</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Motor No</td>
              <td class="py-1 px-3"><input type="text" class="w-full font-mono bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">5</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Motor Watt</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">6</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Class of Vehicle, Seating Capacity</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">7</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Battery</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">8</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Weight</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">9</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Wheel Base</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">10</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Tyre Size</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">11</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Year of Manufacture</td>
              <td class="py-1 px-3"><input type="text" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">12</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Price</td>
              <td class="py-1 px-3"><input type="text" placeholder="৳" class="w-full font-semibold bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">13</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Special Discount</td>
              <td class="py-1 px-3"><input type="text" placeholder="৳" class="w-full bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="bg-amber-50/60">
              <td class="py-1.5 px-2.5 text-center font-bold text-slate-700 border-r border-slate-200">14</td>
              <td class="py-1.5 px-3 font-bold text-slate-900 border-r border-slate-200">Paid Taka</td>
              <td class="py-1 px-3"><input type="text" placeholder="৳" class="w-full font-bold text-slate-900 bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="py-1.5 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">15</td>
              <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">Taka (In Word)</td>
              <td class="py-1 px-3"><input type="text" class="w-full italic bg-transparent focus:outline-none" /></td>
            </tr>
            <tr class="bg-slate-50">
              <td class="py-2 px-2.5 text-center font-semibold text-slate-500 border-r border-slate-200">16</td>
              <td class="py-2 px-3 font-medium text-slate-800 border-r border-slate-200">Warranty Book Delivered</td>
              <td class="py-1.5 px-3 flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-5">
                  <label class="inline-flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" class="h-4 w-4 rounded border-slate-400 text-slate-900" />
                    <span class="font-medium">Yes</span>
                  </label>
                  <label class="inline-flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" class="h-4 w-4 rounded border-slate-400 text-slate-900" />
                    <span class="font-medium">No</span>
                  </label>
                </div>
                <div class="flex items-center gap-2 flex-1 min-w-[180px]">
                  <span class="font-semibold text-slate-700 whitespace-nowrap">Warranty:</span>
                  <input type="text" placeholder="e.g. 1 Year / 12 Months" class="w-full border-b border-dashed border-slate-400 bg-transparent px-1 py-0.5 focus:outline-none" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      
      <div class="rounded-xl bg-slate-50 border-l-4 border-red-600 px-4 py-3 text-xs text-slate-700">
        Received with thanks the vehicle in new condition along with the <span class="font-semibold text-slate-900">Charger &amp; Accessories</span>.
      </div>

      
      <footer class="pt-10 grid grid-cols-2 gap-12 text-xs">
        <div class="text-center">
          <div class="border-t border-slate-800 pt-2 font-semibold text-slate-800">
            Buyer's Signature
          </div>
        </div>
        <div class="text-center">
          <div class="border-t border-slate-800 pt-2 font-semibold text-slate-800">
            Authority Signature
          </div>
        </div>
      </footer>
    </div> -->

  </article>
</template>