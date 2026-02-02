import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { Link } from "react-router-dom";
import ProductCardSkeleton from "../components/ProductCardSkeleton.jsx";
import ProductSkeletonGrid from "../components/ProductSkeletonGrid.jsx"

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

  useEffect(() => {
    fetch(`${BASEURL}/api/products/`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-extrabold tracking-[0.18em] text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10 sm:mb-12">
          NEW ARRIVALS
        </h2>

        <ProductSkeletonGrid />
      </div>
    </section>
  );
}


  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="newarrivals"
          className="text-center font-extrabold tracking-[0.18em] text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10 sm:mb-12"
        >
          NEW ARRIVALS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 pb-12">
          {products.length > 0 ? (
            products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No products available.
            </p>
          )}
        </div>

        <Link
          to="/products"
          className="mx-auto block w-fit rounded-full border border-gray-300 bg-white px-10 py-3 text-base font-medium shadow-sm transition-colors duration-200 hover:border-black hover:bg-black hover:text-white sm:text-lg"
        >
          View All
        </Link>
      </div>
    </section>
  );
}

export default ProductList;