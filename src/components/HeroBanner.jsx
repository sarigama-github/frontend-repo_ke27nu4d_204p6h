export default function HeroBanner() {
  return (
    <div className="relative w-full">
      <div className="max-w-6xl mx-auto px-4">
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <div className="relative h-56 md:h-72 w-full">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
              alt="Scenic roadway and bridge"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 text-white">
              <h1 className="text-xl md:text-2xl font-semibold drop-shadow-sm">Road & Bridge Admin</h1>
              <p className="text-sm md:text-base text-slate-100/90">Manage sections, segments, bridges and master data in one place.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
