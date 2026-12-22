"use client"

/** Opens the browser's print dialog, where the page can be saved as a PDF. */
export function PrintButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      Print or save as PDF
    </button>
  )
}
