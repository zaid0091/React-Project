import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-none rounded-3xl hover:shadow-lg transition-transform p-4 sm:p-5 cursor-pointer flex flex-col">
        {/* Image block */}
        <div className="bg-none rounded-2xl flex items-center justify-center mb-4">
          <img
            src={`${BASEURL}${product.image}`}
            alt={product.name}
            className="rounded-3xl max-h-full max-w-full object-contain"
          />
        </div>

        {/* Name */}
        <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-1 line-clamp-2">
          {product.name}
        </h2>

        {/* Price */}
        <p className="text-lg sm:text-xl font-bold text-gray-900">
          ${product.price}
        </p>
      </div>
    </Link>
  );
}

export default ProductCard;