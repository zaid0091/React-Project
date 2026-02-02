import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`${BASEURL}/api/products/${id}/`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product details");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, [id, BASEURL]);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-900 border-t-transparent"></div>
          <p className="mt-4 text-slate-600">Loading product details...</p>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100 flex items-center justify-center px-4">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 max-w-md w-full text-center">
          <p className="text-red-600 font-medium">Error: {error}</p>
        </div>
      </div>
    );
  }
  if (!product) {
    return (
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100 flex items-center justify-center px-4">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-md w-full text-center">
          <p className="text-slate-600 font-medium">No product found</p>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!localStorage.getItem("access_token")) {
      window.location.href = "/login";
      return;
    }
    addToCart(product.id);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100 pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back button */}
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-6 transition"
        >
          <span>←</span>
          <span>Back to Home</span>
        </a>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <div className="lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
              <div className="w-full max-w-md aspect-square rounded-2xl flex items-center justify-center overflow-hidden shadow-sm">
                <img
                  src={`${product.image}`}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div> 
            </div>

            {/* Details Section */}
            <div className="lg:w-1/2 p-6 sm:p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                  {product.name}
                </h1>

                {product.description && (
                  <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>
                )}

                <div className="flex items-baseline gap-3 mb-8">
                  <p className="text-3xl sm:text-4xl font-bold text-slate-900">
                    ${product.price}
                  </p>
                  {product.original_price && product.original_price > product.price && (
                    <>
                      <p className="text-lg text-slate-400 line-through">
                        ${product.original_price}
                      </p>
                      <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded">
                        SALE
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleAddToCart}
                  className="w-full rounded-full bg-slate-900 text-white px-6 py-3.5 text-sm font-semibold hover:bg-transparent hover:text-black hover:border transition shadow-md hover:shadow-lg"
                >
                  Add to Cart 🛒
                </button>

                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <span>✓</span> Free shipping
                  </span>
                  <span className="flex items-center gap-1">
                    <span>✓</span> Secure checkout
                  </span>
                  <span className="flex items-center gap-1">
                    <span>✓</span> Easy returns
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;