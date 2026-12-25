import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { getCategories, getProducts } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import { useDebounce } from '../hooks/useDebounce'
import ProductCard from '../components/ProductCard'
import Pagination from '../components/Pagination'

const LIMIT = 12

const SORT_OPTIONS = {
  '': { label: 'Default' },
  'price-asc': { label: 'Price: low to high', sortBy: 'price', order: 'asc' },
  'price-desc': { label: 'Price: high to low', sortBy: 'price', order: 'desc' },
  'rating-desc': { label: 'Top rated', sortBy: 'rating', order: 'desc' },
}

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const q = searchParams.get('q') || ''
  const sort = searchParams.get('sort') || ''
  const page = Number(searchParams.get('page')) || 1
  const sortOption = SORT_OPTIONS[sort] || SORT_OPTIONS['']

  const [searchInput, setSearchInput] = useState(q)
  const debouncedSearch = useDebounce(searchInput.trim())

  const { data: categories } = useFetch(getCategories)

  const { data, loading, error } = useFetch(
    () =>
      getProducts({
        limit: LIMIT,
        skip: (page - 1) * LIMIT,
        category,
        q,
        sortBy: sortOption.sortBy,
        order: sortOption.order,
      }),
    [category, q, sort, page]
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


  useEffect(() => {
    if (debouncedSearch !== q) {
      updateParams({ q: debouncedSearch, category: '', page: '' })
    }
  }, [debouncedSearch])

  useEffect(() => {
    if (q !== debouncedSearch) setSearchInput(q)
   
  }, [q])

  function handleCategoryChange(slug) {
    updateParams({ category: slug, q: '', page: '' })
  }

  function handlePageChange(newPage) {
    updateParams({ page: newPage === 1 ? '' : String(newPage) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const title = q
    ? `Results for "${q}"`
    : category
      ? category.replaceAll('-', ' ')
      : 'All Products'

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      <aside className="lg:w-56 shrink-0">
        <h2 className="font-bold text-lg mb-3">Categories</h2>
        <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('')}
            className={`text-left capitalize shrink-0 px-3 py-2 rounded-lg text-sm ${
              !category && !q ? 'bg-purple-700 text-white' : 'hover:bg-gray-100'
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
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              id="shop-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products..."
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-purple-600"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            Sort by
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value, page: '' })}
              className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
            >
              {Object.entries(SORT_OPTIONS).map(([value, option]) => (
                <option key={value} value={value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <h1 className="text-2xl font-bold capitalize mb-4">
          {title}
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