import Link from "next/link";

async function getProducts() {
  try {
    const res = await fetch("https://shopease-puce-seven.vercel.app/products", { cache: "no-store" });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const products = await res.json();
    return products.slice(0, 6); // Take first 6 for showcase
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function ProductsShowcase() {
  const products = await getProducts();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12 animate-fade-in-up">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Products</h2>
            <p className="text-gray-600">Top picks from our collection</p>
          </div>
          <Link href="/items" className="text-blue-600 hover:text-blue-800 font-medium transition-all duration-300 hover:scale-105">
            View All Products →
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12 animate-fade-in">
            <p className="text-gray-500">No products available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={product._id} className={`bg-white rounded-xl shadow-sm hover-lift overflow-hidden group animate-fade-in-up animation-delay-${index * 100}`}>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 animate-scale-in">
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">{product.category || "General"}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors duration-300">{product.name}</h3>
                    <span className="text-xl font-bold text-blue-600">${product.price?.toFixed(2) || "0.00"}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description || "No description available"}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 0) ? "text-yellow-400 animate-pulse" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">{product.rating || 0}</span>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full transition-all duration-300 ${
                        (product.stock || 0) > 0 ? "bg-green-100 text-green-800 hover:bg-green-200" : "bg-red-100 text-red-800 hover:bg-red-200"
                      }`}
                    >
                      {(product.stock || 0) > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                  <Link href={`/items/${product._id}`}>
                    <button className="mt-6 w-full py-2 px-4 bg-gray-100 text-gray-800 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 hover-lift">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
