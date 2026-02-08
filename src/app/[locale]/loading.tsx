import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar Skeleton */}
      <div className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-6 py-5">
        <Skeleton className="h-8 w-16" />
        <div className="flex gap-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </div>

      {/* Hero Skeleton */}
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col items-center gap-4 lg:items-start">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-16 w-80 md:h-20 md:w-96" />
            <Skeleton className="h-8 w-64" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-7 w-24 rounded-full" />
              ))}
            </div>
            <Skeleton className="h-20 w-full max-w-lg" />
            <div className="flex gap-4">
              <Skeleton className="h-12 w-40 rounded-full" />
              <Skeleton className="h-12 w-40 rounded-full" />
            </div>
          </div>
          <Skeleton className="h-64 w-64 rounded-full md:h-80 md:w-80 lg:h-96 lg:w-96" />
        </div>
      </div>

      {/* Section Skeletons */}
      {[1, 2, 3].map((section) => (
        <div key={section} className="py-32 px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-20 flex flex-col items-center gap-4">
              <Skeleton className="h-8 w-32 rounded-full" />
              <Skeleton className="h-12 w-64" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-64 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
