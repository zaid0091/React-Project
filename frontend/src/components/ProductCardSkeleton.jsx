function ProductCardSkeleton() {
  return (
    <div className="rounded-3xl p-4 sm:p-5 animate-pulse flex flex-col">
      {/* image skeleton */}
      <div className="h-48 w-full bg-gray-200 rounded-3xl mb-4"></div>

      {/* title skeleton */}
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>

      {/* price skeleton */}
      <div className="h-5 bg-gray-200 rounded w-1/3"></div>
    </div>
  );
}

export default ProductCardSkeleton;
