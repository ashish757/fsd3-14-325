import { useEffect, useState, suspense, use } from "react";


const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

  return (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gray-50 min-h-screen">
    {/* Header Section */}
    <div className="mb-8 border-b border-gray-200 pb-4 flex items-center justify-between">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
        Total <span className="text-indigo-600">{products.length}</span> Products found
      </h1>
    </div>

    {/* Product Grid */}
    {products.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col justify-between"
          >
            {/* Image Container */}
            <div className="aspect-square w-full bg-gray-100 overflow-hidden relative group">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              {/* Rating Badge */}
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-gray-800 shadow-sm flex items-center gap-1">
                <span className="text-amber-500">★</span>
                <span>{product.rating}</span>
              </div>
            </div>

            {/* Content Container */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 line-clamp-1 mb-1">
                  {product.title}
                </h2>
                <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                  {product.description}
                </p>
              </div>

              {/* Price & Action Footer */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">
                  ${product.price}
                </span>
                <button className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      /* Empty State */
      <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
        <p className="text-gray-500 text-lg">No products found.</p>
      </div>
    )}
  </div>
);


};
export default Products;