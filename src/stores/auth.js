import { defineStore } from 'pinia'
import { ref } from 'vue'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const profile = ref(null)
  const loading = ref(true)
  let initPromise = null

  function init() {
    if (initPromise) return initPromise

    initPromise = new Promise(resolve => {
      onAuthStateChanged(auth, async current => {
        user.value = current
        profile.value = null

        if (current) {
          try {
            const snap = await getDoc(doc(db, 'users', current.uid))
            profile.value = snap.exists() ? snap.data() : null
          } catch (e) {
            console.error('Could not load dealer profile', e)
          }
        }

        loading.value = false
        resolve()
      })
    })

    return initPromise
  }

  async function login(email, password) {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    const snap = await getDoc(doc(db, 'users', credential.user.uid))
    if (!snap.exists() || snap.data().role !== 'admin' || snap.data().active === false) {
      await signOut(auth)
      throw new Error(
        'This account is not enabled as a dealer administrator. Create the user profile in Firestore as described in README.md.'
      )
    }
    user.value = credential.user
    profile.value = snap.data()
    return credential.user
  }

  async function logout() {
    await signOut(auth)
    user.value = null
    profile.value = null
  }

  return {
    user,
    profile,
    loading,
    init,
    login,
    logout,
    isAdmin: () => profile.value?.role === 'admin' && profile.value?.active !== false,
  }
})