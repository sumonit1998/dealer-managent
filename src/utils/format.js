export const money = value => new Intl.NumberFormat('en-BD', {
  style: 'currency', currency: 'BDT', maximumFractionDigits: 0
}).format(Number(value || 0))

export const dateText = value => {
  if (!value) return '—'
  const date = value?.toDate ? value.toDate() : new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('en-GB')
}

export const errorMessage = error => {
  const messages = {
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/weak-password': 'Password must contain at least 6 characters.',
    'permission-denied': 'Permission denied. Check your Firestore rules and dealer account role.'
  }
  return messages[error?.code] || error?.message || 'Something went wrong.'
}
