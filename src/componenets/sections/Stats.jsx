export default function Stats() {
  const stats = [
    {
      value: "50,000+",
      label: "Happy Customers",
      description: "Served worldwide",
    },
    {
      value: "10,000+",
      label: "Products",
      description: "Across 20+ categories",
    },
    {
      value: "24/7",
      label: "Support",
      description: "Always here to help",
    },
    {
      value: "98%",
      label: "Satisfaction Rate",
      description: "Based on customer reviews",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Impact in Numbers</h2>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto">Trusted by thousands of customers worldwide for quality and reliability</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-xl font-semibold text-white mb-2">{stat.label}</div>
              <div className="text-blue-100">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
