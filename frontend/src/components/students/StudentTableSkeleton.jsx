function StudentTableSkeleton() {
  return (
    <div className="divide-y divide-white/5">
      <div className="hidden grid-cols-[0.9fr_1.6fr_1fr_1fr_0.9fr] gap-4 px-6 py-4 md:grid">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="skeleton h-4 rounded"
          />
        ))}
      </div>

      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="grid gap-4 px-6 py-5 md:grid-cols-[0.9fr_1.6fr_1fr_1fr_0.9fr] md:items-center"
        >
          <div className="skeleton h-5 w-16 rounded-xl" />
          <div>
            <div className="skeleton h-4 w-36 rounded" />
            <div className="skeleton mt-2 h-3 w-44 rounded" />
          </div>
          <div className="skeleton h-7 w-24 rounded-full" />
          <div className="skeleton h-4 w-24 rounded" />
          <div className="ml-auto skeleton h-10 w-24 rounded-2xl" />
        </div>
      ))}
    </div>
  );
}

export default StudentTableSkeleton;
