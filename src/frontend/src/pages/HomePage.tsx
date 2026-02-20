import { useGetAllWatches } from '../hooks/useQueries';
import WatchCard from '../components/WatchCard';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle } from 'lucide-react';

export default function HomePage() {
  const { data: watches, isLoading, error } = useGetAllWatches();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full overflow-hidden bg-gradient-to-br from-luxury-charcoal via-luxury-charcoal-light to-luxury-charcoal">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-watches.dim_1920x800.png"
            alt="Luxury watches"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-luxury-charcoal/50 to-transparent" />
        </div>
        <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
          <h1 className="mb-6 font-serif text-5xl font-light tracking-wide text-luxury-cream md:text-7xl">
            Timeless Elegance
          </h1>
          <p className="max-w-2xl font-sans text-lg font-light tracking-wide text-luxury-cream/80 md:text-xl">
            Discover our curated collection of exceptional timepieces, where craftsmanship meets sophistication
          </p>
        </div>
      </section>

      {/* Collection Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-4xl font-light tracking-wide text-foreground">
            Our Collection
          </h2>
          <div className="mx-auto h-px w-24 bg-luxury-gold" />
        </div>

        {error && (
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-lg border border-destructive/20 bg-destructive/5 p-8 text-center">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <p className="font-sans text-sm text-destructive">
              Unable to load watches. Please try again later.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square w-full rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-5 w-1/3" />
              </div>
            ))}
          </div>
        )}

        {watches && watches.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {watches.map((watch) => (
              <WatchCard key={watch.id.toString()} watch={watch} />
            ))}
          </div>
        )}

        {watches && watches.length === 0 && !isLoading && (
          <div className="mx-auto max-w-md text-center">
            <p className="font-sans text-lg font-light text-muted-foreground">
              No watches available at the moment. Please check back soon.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
