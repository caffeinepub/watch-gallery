import { useParams, Link } from '@tanstack/react-router';
import { useGetWatch } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function WatchDetailPage() {
  const { id } = useParams({ from: '/watch/$id' });
  const watchId = BigInt(id);
  const { data: watch, isLoading, error } = useGetWatch(watchId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Skeleton className="mb-8 h-10 w-32" />
        <div className="grid gap-12 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full rounded-lg" />
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-px w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-10 w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !watch) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Link to="/">
          <Button variant="ghost" className="mb-8 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Collection
          </Button>
        </Link>
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-lg border border-destructive/20 bg-destructive/5 p-8 text-center">
          <AlertCircle className="h-12 w-12 text-destructive" />
          <p className="font-sans text-sm text-destructive">
            Watch not found. It may have been removed or the ID is incorrect.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/">
        <Button
          variant="ghost"
          className="mb-8 gap-2 font-sans text-sm uppercase tracking-widest transition-colors hover:text-luxury-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Collection
        </Button>
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Image Section */}
        <div className="relative overflow-hidden rounded-lg border border-border/40 bg-gradient-to-br from-muted/30 to-muted/10 p-8">
          <img
            src={watch.image.getDirectURL()}
            alt={watch.name}
            className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <p className="mb-2 font-sans text-sm font-light uppercase tracking-widest text-luxury-gold">
              {watch.brand}
            </p>
            <h1 className="font-serif text-4xl font-light tracking-wide text-foreground md:text-5xl">
              {watch.name}
            </h1>
          </div>

          <Separator className="bg-border/40" />

          <div className="space-y-4">
            <h2 className="font-sans text-sm font-light uppercase tracking-widest text-muted-foreground">
              Description
            </h2>
            <p className="font-sans text-base font-light leading-relaxed text-foreground/90">
              {watch.description}
            </p>
          </div>

          <Separator className="bg-border/40" />

          <div className="space-y-4">
            <h2 className="font-sans text-sm font-light uppercase tracking-widest text-muted-foreground">
              Price
            </h2>
            <p className="font-serif text-3xl font-light tracking-wide text-luxury-gold">
              ${watch.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>

          <div className="pt-4">
            <p className="font-sans text-xs font-light italic text-muted-foreground">
              Each timepiece is a testament to exceptional craftsmanship and enduring quality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
