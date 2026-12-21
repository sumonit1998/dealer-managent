
<script setup>
import { computed } from 'vue'
import { money, dateText } from '../utils/format'
import { numberToWords } from '../utils/numbertoWord'
import revoo from './revoo.svg'

const props = defineProps({
  invoice: {
    type: Object,
    required: true,
  },
})

const computedWords = computed(() => {
  if (props.invoice.amountInWords) {
    return props.invoice.amountInWords
  }

  const amount =
    props.invoice.paidAmount ??
    props.invoice.totalAmount ??
    0

  return numberToWords(amount)
})
</script>


<template>
  <article
    id="invoice-paper"
    class="mx-auto max-w-4xl bg-white p-8 text-slate-900 shadow-sm print:shadow-none"
  >
  <div class="h-2 w-full bg-gradient-to-r from-slate-900 via-red-600 to-amber-500"></div>
    <div class="p-1  space-y-5" style="padding: 10px 2rem;">
      <section class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-slate-900 pb-4">
        
        <div class="flex items-center gap-4">
          <div class="text-white px-4 py-2.5 rounded-xl border border-slate-800 shrink-0">
            <img :src="revoo" alt="logo" />
            <div class="text-[9px] font-bold tracking-[0.13em]  text-slate-900 uppercase mt-1">
              Electric Motorcycle Brand
            </div>
          </div>
          
        </div>
        <div class="text-center">
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Rasel Enterprise
            </h2>
            <p class="text-xs text-slate-800 mt-0.5 font-medium">
              Address: Notun Bus Stand, Jamalpur-2000.
            </p>
            <p class="text-xs text-slate-800 font-medium">
              Call: 01720-020002, 01745-392553
             <br/>
              Email: raselahmed270382@gmail.com
            </p>
          </div>

        
        <div class="sm:text-right shrink-0" style="margin-right: 10px;">
          <span class="text-md  font-extrabold tracking-tight text-slate-900 leading-tight uppercase">
            Delivery Challan
          </span>
          <p class="mt-1 text-sm font-semibold text-slate-700">
          Cust. ID: {{ invoice.invoiceNumber }}
        </p>
        <p class="text-sm text-slate-500">
          Date: {{ dateText(invoice.saleDate) }}
        </p>
        </div>
      </section>
       <section class="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs md:grid-cols-12">
        <div class="space-y-2 md:col-span-8">
          <div class="grid grid-cols-12 items-center gap-2">
            <label class="col-span-4 font-semibold text-slate-600 sm:col-span-3">Customer Name</label>
            <p class="col-span-8 font-bold text-slate-900 sm:col-span-9">
              : {{ invoice.customerName || '—' }}
            </p>
          </div>

          <div class="grid grid-cols-12 items-center gap-2">
            <label class="col-span-4 font-semibold text-slate-600 sm:col-span-3">Father's / Husband's</label>
            <p class="col-span-8 font-bold text-slate-900 sm:col-span-9">
              : {{ invoice.customerFather || '—' }}
            </p>
           
          </div>

          <div class="grid grid-cols-12 items-center gap-2">
            <label class="col-span-4 font-semibold text-slate-600 sm:col-span-3">Customer Address</label>
            <p class="col-span-8 font-bold text-slate-900 sm:col-span-9">
              : {{ invoice.customerAddress  }}
            </p>
            
          </div>
          <div class="grid grid-cols-12 items-center gap-2">
              <label class="col-span-4 font-semibold text-slate-600 sm:col-span-3"">customer Mobile</label>
                <p class="col-span-8 font-bold text-slate-900 sm:col-span-9">
                : {{ invoice.customerPhone  }}
              </p>
            </div>
             <div class="grid grid-cols-12 items-center gap-2">
              <label class="col-span-4 font-semibold text-slate-600 sm:col-span-3">Customer NID</label>
              <p class="col-span-8 font-bold text-slate-900 sm:col-span-9">
               : {{ invoice.customerNid || invoice.nid || '—' }}
              </p>
            </div>
        </div>
      </section>
      <section class="overflow-hidden rounded-xl border border-slate-300">
        <table class="w-full border-collapse text-xs">
          <thead>
            <tr class="bg-gray-600 text-left text-white">
              <th class="w-10 border-r border-slate-700 px-2.5 py-2 text-center font-semibold">#</th>
              <th class="w-[42%] border-r border-slate-700 px-3 py-2 font-semibold">Particulars</th>
              <th class="px-3 py-2 font-semibold">Details / Specification</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-200">
            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">1</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Model of Vehicle</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.model}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">2</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Color</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.color}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">3</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Chassis No</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.chassisNo}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">4</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Motor No</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.engineNo}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">5</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Motor Watt</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.motor}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">6</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Class of Vehicle, Seating Capacity</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.seat}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">7</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Battery</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.battery}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">8</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Weight</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.weight}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">9</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Wheel Base</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.wheelBase}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">10</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Tyre Size</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.TyreSize}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">11</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Year of Manufacture</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.manufactureYear}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">12</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Price</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.sellingPrice}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">13</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Special Discount</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.discount}}</P>
              </td>
            </tr>

            <tr class="bg-amber-50/60">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-bold text-slate-700">14</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-bold text-slate-900">Paid Taka</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.paidAmount}}</P>
              </td>
            </tr>

            <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">15</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Taka (In Word)</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9"> {{ computedWords }}</P> 
                
              </td>
            </tr>

            <tr class="bg-slate-50">
              <td class="border-r border-slate-200 px-2.5 py-2 text-center font-semibold text-slate-500">16</td>
              <td class="border-r border-slate-200 px-3 py-2 font-medium text-slate-800">Warranty Book Delivered</td>
              <td class="flex flex-wrap items-center justify-between gap-4 px-3 py-1.5">
                <div class="flex items-center gap-5">
                 <label class="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="radio"
                    name="warrantyBookDelivered"
                    value="yes"
                    :checked="Boolean(invoice.warrantyBookDelivered)"
                    class="h-4 w-4 border-slate-400 text-slate-900"
                  />
                  <span class="font-medium">Yes</span>
                </label>

                <label class="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="radio"
                    name="warrantyBookDelivered"
                    value="no"
                    :checked="invoice.warrantyBookDelivered === false"
                    class="h-4 w-4 border-slate-400 text-slate-900"
                  />
                  <span class="font-medium">No</span>
                </label>
                </div>
              </td>
            </tr>
             <tr class="odd:bg-white even:bg-slate-50/70">
              <td class="border-r border-slate-200 px-2.5 py-1.5 text-center font-semibold text-slate-500">17</td>
              <td class="border-r border-slate-200 px-3 py-1.5 font-medium text-slate-800">Warranty</td>
              <td class="px-3 py-1">
                <P class="font-bold text-slate-900 sm:col-span-9">{{invoice.notes}}</P>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
       <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border-l-4 border-red-600 bg-slate-50 px-4 py-3 text-xs text-slate-700">
         <span>
          Received with thanks the vehicle in new condition along with the
          <span class="font-semibold text-slate-900">Charger &amp; Accessories</span>.
        </span>
        <!-- <span v-if="invoice.dueAmount !== undefined && Number(invoice.dueAmount) > 0" class="font-bold text-red-700">
          Due Balance: {{ money(invoice.dueAmount) }}
        </span> -->
      </div>

      <footer class="grid grid-cols-2 gap-12 pt-10 text-xs">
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
    </div>  

  </article>
</template>