export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Browse Products",
      description: "Explore our wide range of products across various categories.",
      icon: "🛍️",
    },
    {
      number: "02",
      title: "Add to Cart",
      description: "Select your favorite items and add them to your shopping cart.",
      icon: "🛒",
    },
    {
      number: "03",
      title: "Secure Checkout",
      description: "Complete your purchase with our secure payment gateway.",
      icon: "💳",
    },
    {
      number: "04",
      title: "Fast Delivery",
      description: "Get your products delivered quickly to your doorstep.",
      icon: "🚚",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Simple steps to get your favorite products delivered to your door</p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gray-200"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-100 text-blue-600 text-4xl mb-6">{step.icon}</div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-3">
                  <span className="text-2xl font-bold text-blue-600">{step.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
