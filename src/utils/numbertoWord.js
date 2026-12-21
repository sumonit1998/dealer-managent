
const ones = [
  '', 'One', 'Two', 'Three', 'Four', 'Five',
  'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen',
  'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen',
  'Nineteen'
]

const tens = [
  '', '', 'Twenty', 'Thirty', 'Forty',
  'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'
]

function convertNumber(num) {
  if (num === 0) return 'Zero'

  if (num < 20) return ones[num]

  if (num < 100) {
    return tens[Math.floor(num / 10)] +
      (num % 10 ? ' ' + ones[num % 10] : '')
  }

  if (num < 1000) {
    return ones[Math.floor(num / 100)] +
      ' Hundred' +
      (num % 100 ? ' ' + convertNumber(num % 100) : '')
  }

  if (num < 100000) {
    return convertNumber(Math.floor(num / 1000)) +
      ' Thousand' +
      (num % 1000 ? ' ' + convertNumber(num % 1000) : '')
  }

  if (num < 10000000) {
    return convertNumber(Math.floor(num / 100000)) +
      ' Lakh' +
      (num % 100000 ? ' ' + convertNumber(num % 100000) : '')
  }

  if (num < 1000000000) {
    return convertNumber(Math.floor(num / 10000000)) +
      ' Crore' +
      (num % 10000000 ? ' ' + convertNumber(num % 10000000) : '')
  }

  return ''
}

export function numberToWords(amount) {
  const num = Number(amount)

  if (!Number.isFinite(num) || num < 0 || num >= 100000000000) {
    return ''
  }

  if (!Number.isInteger(num)) {
    return ''
  }

  return convertNumber(num) + ' Taka Only'
}
