import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAddWatch } from '../hooks/useMutations';
import { ExternalBlob } from '../backend';

export default function AddWatchPage() {
  const navigate = useNavigate();
  const { mutate: addWatch, isPending, isError, error } = useAddWatch();

  const [brand, setBrand] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!brand || !name || !description || !price || !imageFile) {
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum < 0) {
      return;
    }

    try {
      const arrayBuffer = await imageFile.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      const blob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      addWatch(
        {
          brand,
          name,
          description,
          price: priceNum,
          image: blob,
        },
        {
          onSuccess: () => {
            navigate({ to: '/' });
          },
        }
      );
    } catch (err) {
      console.error('Error processing image:', err);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <Card className="border-border/40 bg-background/95 backdrop-blur">
          <CardHeader>
            <CardTitle className="font-serif text-3xl font-light tracking-wide">
              Add New Watch
            </CardTitle>
            <CardDescription className="font-sans text-muted-foreground">
              Add a new timepiece to your collection
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="brand" className="font-sans text-sm font-light uppercase tracking-widest">
                  Brand
                </Label>
                <Input
                  id="brand"
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g., Rolex, Omega, Patek Philippe"
                  required
                  className="border-border/40 bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="font-sans text-sm font-light uppercase tracking-widest">
                  Model Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Submariner, Speedmaster"
                  required
                  className="border-border/40 bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-sans text-sm font-light uppercase tracking-widest">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the watch's features, history, and craftsmanship..."
                  required
                  rows={4}
                  className="border-border/40 bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="font-sans text-sm font-light uppercase tracking-widest">
                  Price (USD)
                </Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g., 15000.00"
                  required
                  className="border-border/40 bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="font-sans text-sm font-light uppercase tracking-widest">
                  Watch Image
                </Label>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      required
                      className="border-border/40 bg-background"
                    />
                    <Upload className="h-5 w-5 text-muted-foreground" />
                  </div>
                  {imagePreview && (
                    <div className="relative aspect-square w-full max-w-xs overflow-hidden rounded-lg border border-border/40">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  {isPending && uploadProgress > 0 && uploadProgress < 100 && (
                    <div className="space-y-2">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full bg-luxury-gold transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <p className="text-center text-sm text-muted-foreground">
                        Uploading: {uploadProgress}%
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {isError && (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
                  <p className="text-sm text-destructive">
                    {error instanceof Error ? error.message : 'Failed to add watch. Please try again.'}
                  </p>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="flex-1 bg-luxury-gold font-sans text-sm font-light uppercase tracking-widest text-luxury-charcoal hover:bg-luxury-gold/90"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding Watch...
                    </>
                  ) : (
                    'Add Watch'
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate({ to: '/' })}
                  disabled={isPending}
                  className="flex-1 border-border/40 font-sans text-sm font-light uppercase tracking-widest"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
