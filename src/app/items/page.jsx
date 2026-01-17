import Image from "next/image";
import Link from "next/link";

async function getProducts() {
  try {
    const res = await fetch("https://shopease-puce-seven.vercel.app/products", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function ItemsPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen py-8 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8 animate-slide-left">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>
            <p className="text-gray-600 mt-2">Browse our collection of high-quality products</p>
          </div>
          <Link href="/add-item" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 hover-lift hover-glow">
            Add New Product
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12 animate-fade-in">
            <p className="text-gray-500 text-lg">No products available yet.</p>
            <Link href="/add-item" className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 hover-lift">
              Add First Product
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div key={product._id} className={`bg-white rounded-lg shadow-md overflow-hidden hover-lift animate-fade-in-up animation-delay-${(index % 4) * 100}`}>
                <div className="h-48 bg-gray-100 overflow-hidden">
                  <img
                    width={300}
                    height={500}
                    src={product.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"}
                    alt={product.name}
                    className="w-full h-full object-cover hover-scale transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors duration-300">{product.name}</h3>
                    <span className="text-blue-600 font-bold hover:scale-110 transition-transform duration-300">${product.price?.toFixed(2) || "0.00"}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors duration-300">{product.category || "General"}</span>
                    <span className="flex items-center text-sm text-gray-500">
                      <svg className="w-4 h-4 text-yellow-400 mr-1 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {product.rating || 0}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/item/${product._id}`} className="flex-1 text-center bg-gray-100 text-gray-800 py-2 rounded hover:bg-blue-600 hover:text-white transition-all duration-300 hover-lift">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
