import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCategories } from '../services/api'

function CategoryList() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadCategories() {
      try {
        const data = await getCategories()
        if (!ignore) setCategories(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadCategories()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-purple-700 pl-3">
        Shop by Category
      </h2>

      {loading && (
        <div className="flex gap-3 overflow-x-auto">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-11 w-32 shrink-0 rounded-full bg-gray-200 animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <p className="text-red-600">Something went wrong: {error}</p>
      )}

      {!loading && !error && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {categories.map((slug) => (
            <Link
              key={slug}
              to={`/shop?category=${slug}`}
              className="shrink-0 capitalize bg-white border border-gray-200 hover:border-purple-700 hover:text-purple-700 rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
            >
              {slug.replaceAll('-', ' ')}
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default CategoryList 