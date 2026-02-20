import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import type { Watch } from '../backend';

interface WatchCardProps {
  watch: Watch;
}

export default function WatchCard({ watch }: WatchCardProps) {
  return (
    <Link
      to="/watch/$id"
      params={{ id: watch.id.toString() }}
      className="group block transition-transform duration-300 hover:scale-[1.02]"
    >
      <Card className="overflow-hidden border-border/40 bg-card transition-shadow duration-300 hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-muted/30 to-muted/10">
          <img
            src={watch.image.getDirectURL()}
            alt={watch.name}
            className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <CardContent className="space-y-3 p-6">
          <div>
            <p className="mb-1 font-sans text-xs font-light uppercase tracking-widest text-luxury-gold">
              {watch.brand}
            </p>
            <h3 className="font-serif text-xl font-light tracking-wide text-foreground transition-colors group-hover:text-luxury-gold">
              {watch.name}
            </h3>
          </div>
          <p className="font-serif text-lg font-light text-muted-foreground">
            ${watch.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
