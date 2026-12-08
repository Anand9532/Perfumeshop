/*import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`} className="block h-full">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col h-full">
        <div className="w-full h-64 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>
          <p className="text-gray-600 text-sm flex-grow">{product.shortDescription}</p>
          <p className="mt-2 text-pink-600 font-semibold">₹{product.price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;*/


import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  const image = product.images?.[0];

  return (
    <Link
      to={`/product/${product._id}`}
      className="group block overflow-hidden rounded-xl border border-[#e9e2d6] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="h-64 overflow-hidden bg-[#f5f1e9]">
        {image ? (
          <img
            src={image}
            alt={product.name || 'Perfume'}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            Image unavailable
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-[#211b14]">
          {product.name || 'Unnamed fragrance'}
        </h3>

        <p className="mb-4 line-clamp-2 min-h-10 text-sm text-gray-500">
          {product.shortDescription || 'Discover this beautiful fragrance.'}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#a88950]">
            {Number.isFinite(Number(product.price))
              ? `₹${Number(product.price).toFixed(2)}`
              : 'Price unavailable'}
          </span>

          <span className="text-sm font-semibold text-[#211b14] transition group-hover:text-[#a88950]">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;

