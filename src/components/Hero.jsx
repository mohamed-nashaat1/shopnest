import { Link } from 'react-router-dom'
import { ArrowRight, Headphones } from 'lucide-react'

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-4">
      <div className="bg-linear-to-r from-purple-100 to-indigo-200 rounded-2xl px-8 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Upgrade Your Style
          </h1>
          <p className="text-4xl md:text-5xl font-bold text-purple-700 mt-1">
            Up to 70% Off
          </p>
          <p className="text-gray-700 mt-4">
            Discover amazing deals on the latest fashion, electronics and more!
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-6 bg-purple-700 hover:bg-purple-800 text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>

        <div className="flex items-center justify-center w-48 h-48 md:w-64 md:h-64 rounded-full bg-white/60 text-purple-700">
          <Headphones size={120} strokeWidth={1.5} />
        </div>
      </div>
    </section>
  )
}

export default Hero