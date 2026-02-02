import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import ProductSkeletonGrid from "../components/ProductSkeletonGrid.jsx"

// BrowseByDressStyle.jsx
const categories = [
    { id: 1, label: "Casual", image: "/images/casual.jpg" },
    { id: 2, label: "Formal", image: "/images/formal.jpg" },
    { id: 3, label: "Party", image: "/images/party.jpg" },
    { id: 4, label: "Gym", image: "/images/gym.jpg" },
];
export default function Browse() {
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
          BROWSE BY DRESS STYLE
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
        <section className="mt-20 w-full flex justify-center px-4 py-8">
            <div className="w-full max-w-5xl rounded-4xl bg-neutral-100 p-6 sm:p-8 lg:p-10 shadow-sm">
                <h2 className="text-center font-extrabold tracking-[0.18em] text-xl sm:text-2xl lg:text-3xl mb-6 sm:mb-8">
                    BROWSE BY DRESS STYLE
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {products.slice(0, 4).map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            type="button"
                            className="relative overflow-hidden rounded-3xl bg-white shadow-sm group aspect-4/3 flex items-stretch text-left"
                        >
                            {/* Image */}
                            <div
                                className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-[1.03]"
                                style={{ backgroundImage: `url(${product.image})` }}
                            />

                            {/* Label */}
                            <span className="absolute left-5 top-5 text-xl sm:text-2xl font-semibold text-black drop-shadow">
                                {product.name}
                            </span>

                            {/* Overlay for better text contrast on hover */}
                            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </ProductCard>
                    ))}
                </div>
            </div>
        </section>
    );
}