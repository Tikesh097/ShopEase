import { Link } from "react-router-dom";

const ProductGrid = ({ products, loading, error }) => {
  if (loading) {
    return <p className="text-center">Loading Products...</p>;
  }

  if (error) {
    return (
      <p className="text-center text-red-500">
        Error loading products: {error}
      </p>
    );
  }

  // Fallback if products is undefined or not an array
  if (!Array.isArray(products) || products.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) =>
        product && product._id ? (
          <Link key={product._id} to={`/product/${product._id}`} className="block">
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
              <div className="w-full h-96 mb-4">
                <img
                  src={product.images?.[0]?.url || "/fallback-image.jpg"}
                  alt={product.images?.[0]?.altText || product.name || "Product"}
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                  draggable="false"
                />
              </div>
              <h3 className="text-sm mb-2">{product.name || "Untitled Product"}</h3>
              <p className="text-gray-700 font-semibold text-sm tracking-tight">
                ${Number(product.price || 0).toFixed(2)}
              </p>
            </div>
          </Link>
        ) : null
      )}
    </div>
  );
};

export default ProductGrid;
