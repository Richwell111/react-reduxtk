const SkeletonCard = () => {
  return (
    <div className="p-4 border-2 border-gray-300 rounded-md animate-pulse">
      <div className="h-8 w-32 bg-gray-300 rounded mb-4"></div>
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-4 w-full bg-gray-300 rounded"></div>
        ))}
      </div>
    </div>
  )
}

export default SkeletonCard
