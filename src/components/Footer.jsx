function Footer() {
  return (
    <footer className="bg-indigo-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-white text-xl font-bold">ShopNest</h2>
          <p className="text-sm">Shop Smart. Live Better.</p>
        </div>
        <p className="text-sm">
          © {new Date().getFullYear()} ShopNest. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer