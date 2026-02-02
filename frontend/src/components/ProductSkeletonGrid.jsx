import ProductCardSkeleton from "../components/ProductCardSkeleton";

function ProductSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 pb-12">
      {[...Array(4)].map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
export default ProductSkeletonGrid