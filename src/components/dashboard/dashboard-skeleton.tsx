import AppHeader from "@/components/app-header";

export default function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 mq-skeleton rounded-lg" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 mq-skeleton rounded-xl" />)}
          </div>
          <div className="h-72 mq-skeleton rounded-2xl" />
          <div className="h-48 mq-skeleton rounded-2xl" />
          <div className="h-40 mq-skeleton rounded-2xl" />
        </div>
      </main>
    </div>
  );
}
