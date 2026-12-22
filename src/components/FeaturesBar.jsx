import { Truck, ShieldCheck, Headset, RefreshCw } from 'lucide-react'

const features = [
  { icon: Truck, title: 'Free Shipping', text: 'On orders over $50' },
  { icon: ShieldCheck, title: 'Secure Payment', text: 'Your information is safe' },
  { icon: Headset, title: '24/7 Support', text: "We're here to help" },
  { icon: RefreshCw, title: 'Easy Returns', text: '30 days return policy' },
]

function FeaturesBar() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-6">
      <div className="bg-white border border-gray-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <div key={feature.title} className="flex items-center gap-3">
              <Icon size={32} className="text-purple-700 shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FeaturesBar