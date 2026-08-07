import AppHeader from "@/components/app-header";

export default function PageSkeleton({ backTo = "/dashboard", backLabel = "Back" }: { backTo?: string; backLabel?: string }) {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo={backTo} backLabel={backLabel} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-56 mq-skeleton rounded-lg" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 mq-skeleton rounded-xl" />)}
          </div>
          <div className="h-64 mq-skeleton rounded-2xl" />
          <div className="h-48 mq-skeleton rounded-2xl" />
          <div className="h-40 mq-skeleton rounded-2xl" />
        </div>
      </main>
    </div>
  );
}
