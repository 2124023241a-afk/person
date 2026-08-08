import AppHeader from "@/components/app-header";

export default function GrowthSkeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" />
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-56 bg-navy-850/60 rounded-lg" />
          <div className="h-4 w-80 bg-navy-850/60 rounded-lg" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-24 bg-navy-850/60 rounded-xl" />)}
          </div>
          <div className="h-72 bg-navy-850/60 rounded-xl" />
          <div className="h-56 bg-navy-850/60 rounded-xl" />
        </div>
      </main>
    </div>
  );
}
