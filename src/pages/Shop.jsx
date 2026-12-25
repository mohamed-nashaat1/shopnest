import { useSearchParams } from 'react-router-dom'
import { getCategories, getProducts } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import ProductCard from '../components/ProductCard'
import Pagination from '../components/Pagination'

const LIMIT = 12

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const page = Number(searchParams.get('page')) || 1

  const { data: categories } = useFetch(getCategories)

  const { data, loading, error } = useFetch(
    () => getProducts({ limit: LIMIT, skip: (page - 1) * LIMIT, category }),
    [category, page]
  )

  const totalPages = data ? Math.ceil(data.total / LIMIT) : 0

  function updateParams(changes) {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setSearchParams(next)
  }

  function handleCategoryChange(slug) {
    updateParams({ category: slug, page: '' })
  }

  function handlePageChange(newPage) {
    updateParams({ page: newPage === 1 ? '' : String(newPage) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      <aside className="lg:w-56 shrink-0">
        <h2 className="font-bold text-lg mb-3">Categories</h2>
        <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('')}
            className={`text-left capitalize shrink-0 px-3 py-2 rounded-lg text-sm ${
              !category ? 'bg-purple-700 text-white' : 'hover:bg-gray-100'
            }`}
          >
            All
          </button>
          {categories?.map((slug) => (
            <button
              key={slug}
              type="button"
              onClick={() => handleCategoryChange(slug)}
              className={`text-left capitalize shrink-0 px-3 py-2 rounded-lg text-sm ${
                category === slug ? 'bg-purple-700 text-white' : 'hover:bg-gray-100'
              }`}
            >
              {slug.replaceAll('-', ' ')}
            </button>
          ))}
        </div>
      </aside>

      <section className="flex-1">
        <h1 className="text-2xl font-bold capitalize mb-4">
          {category ? category.replaceAll('-', ' ') : 'All Products'}
          {data && (
            <span className="text-base font-normal text-gray-500 ml-2">
              ({data.total})
            </span>
          )}
        </h1>

        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: LIMIT }).map((_, i) => (
              <div key={i} className="h-80 rounded-xl bg-gray-200 animate-pulse" />
            ))}
          </div>
        )}

        {error && <p className="text-red-600">Something went wrong: {error}</p>}

        {!loading && !error && data && data.products.length === 0 && (
          <p className="text-gray-600">No products found.</p>
        )}

        {!loading && !error && data && data.products.length > 0 && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {data.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </section>
    </div>
  )
}

export default Shop