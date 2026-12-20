import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function downloadInvoicePdf(element, filename = 'revoo-invoice.pdf') {
  if (!element) throw new Error('Invoice preview was not found.')
  const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff', useCORS: true })
  const image = canvas.toDataURL('image/jpeg', 0.95)
  const pdf = new jsPDF('p', 'mm', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const imageHeight = canvas.height * pageWidth / canvas.width
  let heightLeft = imageHeight
  let position = 0
  pdf.addImage(image, 'JPEG', 0, position, pageWidth, imageHeight)
  heightLeft -= pageHeight
  while (heightLeft > 0) {
    position = heightLeft - imageHeight
    pdf.addPage()
    pdf.addImage(image, 'JPEG', 0, position, pageWidth, imageHeight)
    heightLeft -= pageHeight
  }
  pdf.save(filename)
}
