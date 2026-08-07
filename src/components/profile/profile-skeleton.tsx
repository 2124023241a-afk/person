import AppHeader from "@/components/app-header";

export default function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-10 w-64 mq-skeleton rounded-lg" />
          <div className="h-40 mq-skeleton rounded-2xl" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="h-32 mq-skeleton rounded-2xl" />)}
          </div>
          <div className="h-80 mq-skeleton rounded-2xl" />
        </div>
      </main>
    </div>
  );
}
