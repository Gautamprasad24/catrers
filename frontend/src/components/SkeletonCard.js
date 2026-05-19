export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-[var(--cream)] overflow-hidden">
      <div className="h-1.5 skeleton" />
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl skeleton" />
          <div className="w-20 h-7 rounded-full skeleton" />
        </div>
        <div className="h-5 skeleton mb-2 w-3/4" />
        <div className="h-3 skeleton mb-5 w-1/2" />
        <div className="h-px bg-[var(--cream)] mb-4" />
        <div className="flex justify-between mb-4">
          <div className="h-3 skeleton w-16" />
          <div className="h-5 skeleton w-20" />
        </div>
        <div className="flex gap-1.5">
          <div className="h-6 skeleton w-20 rounded-full" />
          <div className="h-6 skeleton w-24 rounded-full" />
          <div className="h-6 skeleton w-16 rounded-full" />
        </div>
      </div>
      <div className="px-5 pb-5">
        <div className="h-9 skeleton rounded-xl" />
      </div>
    </div>
  );
}
