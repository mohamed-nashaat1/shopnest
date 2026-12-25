import { ChevronLeft, ChevronRight } from 'lucide-react'

function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-4 mt-8">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="flex items-center gap-1 border border-gray-300 rounded-lg px-4 py-2 disabled:opacity-40 disabled:cursor-not-allowed hover:border-purple-700"
      >
        <ChevronLeft size={18} /> Prev
      </button>

      <span className="text-sm text-gray-700">
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="flex items-center gap-1 border border-gray-300 rounded-lg px-4 py-2 disabled:opacity-40 disabled:cursor-not-allowed hover:border-purple-700"
      >
        Next <ChevronRight size={18} />
      </button>
    </nav>
  )
}

export default Pagination