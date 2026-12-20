<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { errorMessage } from '../utils/format'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const busy = ref(false)

async function submit() {
  error.value = ''
  busy.value = true

  try {
    await auth.login(email.value.trim(), password.value)
    router.push('/')
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="grid min-h-screen place-items-center bg-slate-950 p-4">
    <form
      class="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
      @submit.prevent="submit"
    >
      <div class="mb-6 flex items-center gap-3">
        <div
          class="grid h-12 w-12 place-items-center rounded-xl bg-blue-600 text-xl font-black text-white"
        >
          R
        </div>
        <div>
          <h1 class="text-xl font-bold">Revoo Dealer</h1>
          <p class="text-sm text-slate-500">Administrator sign in</p>
        </div>
      </div>

      <label class="field-label">Email address</label>
      <input
        v-model="email"
        class="field mb-4"
        type="email"
        required
        autocomplete="username"
      />

      <label class="field-label">Password</label>
      <input
        v-model="password"
        class="field mb-5"
        type="password"
        required
        autocomplete="current-password"
      />

      <p
        v-if="error"
        class="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
      >
        {{ error }}
      </p>

      <button class="btn-primary w-full" :disabled="busy">
        {{ busy ? 'Signing in...' : 'Sign in' }}
      </button>

      <p class="mt-5 text-xs leading-5 text-slate-400">
        Dealer accounts are created in Firebase Authentication and explicitly
        enabled in the Firestore users collection. Public registration is
        disabled.
      </p>
    </form>
  </div>
</template>