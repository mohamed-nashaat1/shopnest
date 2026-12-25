import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'

function ProductCard({ product }) {
  const { id, title, price, discountPercentage, rating, thumbnail } = product
  const oldPrice = price / (1 - discountPercentage / 100)

  return (
    <article className="relative bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col">
      <button
        type="button"
        aria-label="Add to wishlist"
        className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 text-gray-600 hover:text-purple-700"
      >
        <Heart size={18} />
      </button>

      <Link to={`/product/${id}`} className="bg-gray-50 aspect-square">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </Link>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <Link
          to={`/product/${id}`}
          className="font-medium text-gray-900 line-clamp-1 hover:text-purple-700"
        >
          {title}
        </Link>

        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          {rating.toFixed(1)}
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-bold text-gray-900">${price.toFixed(2)}</span>
          {discountPercentage > 0 && (
            <span className="text-sm text-gray-500 line-through">
              ${oldPrice.toFixed(2)}
            </span>
          )}
        </div>

        <button
          type="button"
          className="mt-auto bg-purple-700 hover:bg-purple-800 text-white font-medium py-2 rounded-lg transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard