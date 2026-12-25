import { getProducts } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import ProductCard from './ProductCard'

function ProductSection() {
  const { data, loading, error } = useFetch(() =>
    getProducts({ limit: 8, sortBy: 'rating', order: 'desc' })
  )

  return (
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-purple-700 pl-3">
        Top Rated Products
      </h2>

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 rounded-xl bg-gray-200 animate-pulse" />
          ))}
        </div>
      )}

      {error && <p className="text-red-600">Something went wrong: {error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductSection