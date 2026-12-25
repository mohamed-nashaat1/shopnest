const BASE_URL = 'https://dummyjson.com'

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/products/category-list`)

  if (!res.ok) {
    throw new Error('Failed to fetch categories')
  }

  return res.json()
}
export async function getProducts({
  limit = 12,
  skip = 0,
  sortBy,
  order,
  category,
  q,
} = {}) {
  let path = '/products'
  if (q) path = '/products/search'
  else if (category) path = `/products/category/${category}`

  const params = new URLSearchParams({ limit, skip })
  if (q) params.set('q', q)
  if (sortBy) params.set('sortBy', sortBy)
  if (order) params.set('order', order)

  const res = await fetch(`${BASE_URL}${path}?${params}`)

  if (!res.ok) {
    throw new Error('Failed to fetch products')
  }

  return res.json()
} 