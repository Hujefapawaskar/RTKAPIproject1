const SkeletonLoader = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-gray-700/60 bg-linear-to-b from-gray-900/90 to-gray-800/80"
        >
          <div className="aspect-video w-full animate-pulse bg-linear-to-r from-gray-800 via-gray-700 to-gray-800" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-4/5 animate-pulse rounded bg-gray-700" />
            <div className="h-4 w-3/5 animate-pulse rounded bg-gray-700" />
            <div className="h-9 w-28 animate-pulse rounded-lg bg-gray-700" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
