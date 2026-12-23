const BASE_URL = 'https://dummyjson.com'

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/products/category-list`)

  if (!res.ok) {
    throw new Error('Failed to fetch categories')
  }

  return res.json()
}